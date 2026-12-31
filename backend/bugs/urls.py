from django.urls import path

from .views import (
    BugListCreateView,
    BugDetailView,
    BugActivityListView
)

urlpatterns = [
    path('', BugListCreateView.as_view(), name='bug-list-create'),

    path('<int:pk>/', BugDetailView.as_view(), name='bug-detail'),

    path(
        '<int:pk>/activities/',
        BugActivityListView.as_view(),
        name='bug-activities'
    ),
]