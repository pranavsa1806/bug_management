from django.urls import path

from .views import (
    UserListCreateView,
    UserDetailView,
    CurrentUserView
)

urlpatterns = [
    path('me/', CurrentUserView.as_view(), name='current-user'),
    path('', UserListCreateView.as_view(), name='user-list-create'),
    path('<int:pk>/', UserDetailView.as_view(), name='user-detail'),
]