

from django.contrib import admin
from .models import Bug, BugActivity
from users.models import User


@admin.register(Bug)
class BugAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'severity',
        'status',
        'reported_by',
        'assigned_to',
        'release'
    )

    list_filter = ('severity', 'status', 'release')

    search_fields = ('title', 'description')

    def formfield_for_foreignkey(self, db_field, request, **kwargs):

        if db_field.name == "assigned_to":
            kwargs["queryset"] = User.objects.filter(role="DEVELOPER")

        return super().formfield_for_foreignkey(db_field, request, **kwargs)


@admin.register(BugActivity)
class BugActivityAdmin(admin.ModelAdmin):

    list_display = (
        'bug',
        'performed_by',
        'action',
        'created_at'
    )

    list_filter = ('action', 'created_at')

    search_fields = (
        'bug__title',
        'performed_by__username',
        'action',
        'details'
    )