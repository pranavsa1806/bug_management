
from rest_framework.generics import (
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView,
    ListAPIView
)

from .models import Bug, BugActivity
from .serializers import BugSerializer, BugActivitySerializer
from .permissions import BugPermission

from rest_framework.filters import SearchFilter, OrderingFilter
from django_filters.rest_framework import DjangoFilterBackend
from .filters import BugFilter


class BugListCreateView(ListCreateAPIView):

    queryset = Bug.objects.select_related(
        'reported_by',
        'assigned_to',
        'release'
    ).all()

    serializer_class = BugSerializer
    permission_classes = [BugPermission]

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter
    ]

    filterset_class = BugFilter

    search_fields = [
        'title',
        'description'
    ]

    ordering_fields = [
        'created_at',
        'updated_at',
        'severity',
        'status'
    ]

    ordering = ['-created_at']

    def perform_create(self, serializer):

        bug = serializer.save(reported_by=self.request.user)

        BugActivity.objects.create(
            bug=bug,
            performed_by=self.request.user,
            action="BUG_CREATED",
            details=f"Bug '{bug.title}' was reported."
        )


class BugDetailView(RetrieveUpdateDestroyAPIView):

    queryset = Bug.objects.all()
    serializer_class = BugSerializer
    permission_classes = [BugPermission]

    def perform_update(self, serializer):

        old_bug = serializer.instance

        old_title = old_bug.title
        old_description = old_bug.description
        old_severity = old_bug.severity
        old_status = old_bug.status
        old_assignee = old_bug.assigned_to

        bug = serializer.save()

        if old_title != bug.title:

            BugActivity.objects.create(
                bug=bug,
                performed_by=self.request.user,
                action="TITLE_UPDATED",
                details=f"Title changed from '{old_title}' to '{bug.title}'."
            )

        if old_description != bug.description:

            BugActivity.objects.create(
                bug=bug,
                performed_by=self.request.user,
                action="DESCRIPTION_UPDATED",
                details="Bug description was updated."
            )

        if old_severity != bug.severity:

            BugActivity.objects.create(
                bug=bug,
                performed_by=self.request.user,
                action="SEVERITY_UPDATED",
                details=f"Severity changed from {old_severity} to {bug.severity}."
            )

        if old_status != bug.status:

            BugActivity.objects.create(
                bug=bug,
                performed_by=self.request.user,
                action="STATUS_UPDATED",
                details=f"Status changed from {old_status} to {bug.status}."
            )

        if old_assignee != bug.assigned_to:

            if old_assignee is None and bug.assigned_to is not None:

                action = "BUG_ASSIGNED"
                details = f"Bug assigned to {bug.assigned_to.username}."

            elif old_assignee is not None and bug.assigned_to is not None:

                action = "BUG_REASSIGNED"
                details = (
                    f"Bug reassigned from {old_assignee.username} "
                    f"to {bug.assigned_to.username}."
                )

            else:

                action = "BUG_UNASSIGNED"
                details = f"Bug unassigned from {old_assignee.username}."

            BugActivity.objects.create(
                bug=bug,
                performed_by=self.request.user,
                action=action,
                details=details
            )


    def perform_destroy(self, instance):

        # Store bug details before deletion
        bug_title = instance.title
        bug_id = instance.id

        # Record deletion activity
        BugActivity.objects.create(
            bug=instance,
            performed_by=self.request.user,
            action="BUG_DELETED",
            details=f"Bug '{bug_title}' (ID: {bug_id}) was deleted."
        )

        # Delete the bug
        instance.delete()



class BugActivityListView(ListAPIView):

    serializer_class = BugActivitySerializer
    permission_classes = [BugPermission]

    def get_queryset(self):

        bug_id = self.kwargs['pk']

        return BugActivity.objects.filter(
            bug_id=bug_id
        ).select_related(
            'performed_by',
            'bug'
        ).order_by('-created_at')
