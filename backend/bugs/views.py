from rest_framework.generics import ListCreateAPIView

from .models import Bug
from .serializers import BugSerializer


class BugListCreateView(ListCreateAPIView):

    queryset = Bug.objects.all()
    serializer_class = BugSerializer