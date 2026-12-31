from rest_framework import serializers
from .models import Bug, BugActivity


class BugSerializer(serializers.ModelSerializer):

    class Meta:
        model = Bug
        fields = '__all__'


class BugActivitySerializer(serializers.ModelSerializer):

    class Meta:
        model = BugActivity
        fields = '__all__'