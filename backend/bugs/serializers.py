
from rest_framework import serializers
from .models import Bug, BugActivity


class BugSerializer(serializers.ModelSerializer):

    def validate_assigned_to(self, value):

        if value.role != 'DEVELOPER':
            raise serializers.ValidationError(
                "Bugs can only be assigned to Developers."
            )

        return value

    def validate(self, attrs):

        request = self.context.get('request')

        if 'assigned_to' in attrs:
            if request and request.user.role != 'ADMIN':
                raise serializers.ValidationError(
                    "Only Admins can assign or reassign bugs."
                )

        return attrs

    class Meta:
        model = Bug
        fields = '__all__'
        read_only_fields = [
            'reported_by',
            'created_at',
            'updated_at'
        ]


class BugActivitySerializer(serializers.ModelSerializer):

    class Meta:
        model = BugActivity
        fields = '__all__'
