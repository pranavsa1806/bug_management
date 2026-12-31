
from django.db.models import Count
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Bug
from releases.models import Release


class DashboardStatsView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        # Overall bug statistics
        total_bugs = Bug.objects.count()

        status_counts = (
            Bug.objects
            .values('status')
            .annotate(count=Count('id'))
        )

        severity_counts = (
            Bug.objects
            .values('severity')
            .annotate(count=Count('id'))
        )

        # Developer-wise assigned bug counts
        developer_counts = (
            Bug.objects
            .filter(assigned_to__role='DEVELOPER')
            .values(
                'assigned_to__id',
                'assigned_to__username'
            )
            .annotate(count=Count('id'))
        )

        # Release-wise bug counts
        release_counts = (
            Release.objects
            .annotate(bug_count=Count('bugs'))
            .values(
                'id',
                'version',
                'status',
                'bug_count'
            )
        )

        data = {
            'total_bugs': total_bugs,

            'total_releases': Release.objects.count(),

            'status_counts': list(status_counts),

            'severity_counts': list(severity_counts),

            'developer_counts': list(developer_counts),

            'release_counts': list(release_counts),
        }

        return Response(data)
