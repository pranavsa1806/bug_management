from rest_framework.generics import (
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView
)

from .models import Release
from .serializers import ReleaseSerializer


class ReleaseListCreateView(ListCreateAPIView):

    queryset = Release.objects.all()
    serializer_class = ReleaseSerializer


class ReleaseDetailView(RetrieveUpdateDestroyAPIView):

    queryset = Release.objects.all()
    serializer_class = ReleaseSerializer