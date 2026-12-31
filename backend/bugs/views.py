from rest_framework.generics import (
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView
)

from .models import Bug
from .serializers import BugSerializer
from .permissions import BugPermission




class BugListCreateView(ListCreateAPIView):

    queryset = Bug.objects.all()
    serializer_class = BugSerializer
    permission_classes = [BugPermission]

    def perform_create(self, serializer):
        serializer.save(reported_by=self.request.user)



class BugDetailView(RetrieveUpdateDestroyAPIView):

    queryset = Bug.objects.all()
    serializer_class = BugSerializer
    permission_classes = [BugPermission]