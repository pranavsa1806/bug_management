from django.urls import path
from .views import ReleaseListCreateView, ReleaseDetailView

urlpatterns = [
    path('', ReleaseListCreateView.as_view(), name='release-list-create'),
    path('<int:pk>/', ReleaseDetailView.as_view(), name='release-detail'),
]