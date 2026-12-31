from rest_framework.generics import (
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView
)

from .models import Release
from .serializers import ReleaseSerializer
from .permissions import ReleasePermission


class ReleaseListCreateView(ListCreateAPIView):

    queryset = Release.objects.all()
    serializer_class = ReleaseSerializer
    permission_classes = [ReleasePermission]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class ReleaseDetailView(RetrieveUpdateDestroyAPIView):

    queryset = Release.objects.all()
    serializer_class = ReleaseSerializer
    permission_classes = [ReleasePermission]