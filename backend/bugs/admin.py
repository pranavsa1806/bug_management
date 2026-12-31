from django.contrib import admin
from .models import Bug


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