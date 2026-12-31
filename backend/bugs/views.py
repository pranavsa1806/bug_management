from rest_framework.generics import (
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView
)

from .models import Bug
from .serializers import BugSerializer


class BugListCreateView(ListCreateAPIView):

    queryset = Bug.objects.all()
    serializer_class = BugSerializer


class BugDetailView(RetrieveUpdateDestroyAPIView):

    queryset = Bug.objects.all()
    serializer_class = BugSerializer