import django_filters
from .models import Bug


class BugFilter(django_filters.FilterSet):

    status = django_filters.ChoiceFilter(
        choices=Bug.Status.choices
    )

    severity = django_filters.ChoiceFilter(
        choices=Bug.Severity.choices
    )

    assigned_to = django_filters.NumberFilter(
        field_name='assigned_to__id'
    )

    release = django_filters.NumberFilter(
        field_name='release__id'
    )

    class Meta:
        model = Bug
        fields = [
            'status',
            'severity',
            'assigned_to',
            'release'
        ]