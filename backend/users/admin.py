from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


class CustomUserAdmin(UserAdmin):

    fieldsets = UserAdmin.fieldsets + (
        ('DevTrack Information', {
            'fields': ('role',)
        }),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        ('DevTrack Information', {
            'fields': ('role',)
        }),
    )

    list_display = (
        'username',
        'email',
        'role',
        'is_staff',
        'is_superuser'
    )


admin.site.register(User, CustomUserAdmin)