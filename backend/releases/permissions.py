from rest_framework.permissions import BasePermission


class ReleasePermission(BasePermission):

    def has_permission(self, request, view):

        user = request.user

        if not user.is_authenticated:
            return False

        if request.method == 'GET':
            return user.role in ['ADMIN', 'DEVELOPER', 'TESTER']

        if request.method in ['POST', 'PUT', 'PATCH', 'DELETE']:
            return user.role == 'ADMIN'

        return False