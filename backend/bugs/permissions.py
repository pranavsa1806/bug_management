
from rest_framework.permissions import BasePermission


class IsAdmin(BasePermission):

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.role == 'ADMIN'
        )


class IsDeveloper(BasePermission):

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.role == 'DEVELOPER'
        )


class IsTester(BasePermission):

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.role == 'TESTER'
        )


class BugPermission(BasePermission):

    def has_permission(self, request, view):

        user = request.user

        if not user.is_authenticated:
            return False

        if user.role == 'ADMIN':
            return True

        if request.method == 'GET':
            return user.role in ['DEVELOPER', 'TESTER']

        if request.method == 'POST':
            return user.role == 'TESTER'

        if request.method in ['PUT', 'PATCH']:
            return user.role == 'DEVELOPER'

        if request.method == 'DELETE':
            return False

        return False

    def has_object_permission(self, request, view, obj):

        user = request.user

        if user.role == 'ADMIN':
            return True

        if user.role == 'DEVELOPER':

            if request.method in ['PUT', 'PATCH']:
                return obj.assigned_to_id == user.id

            if request.method == 'GET':
                return True

        if user.role == 'TESTER':
            return request.method == 'GET'

        return False
