from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password

from .models import Photo


class UserSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'password'
        ]

    def create(self, validated_data):
        return User.objects.create_user(
            **validated_data
        )


class PhotoSerializer(serializers.ModelSerializer):

    class Meta:
        model = Photo

        fields = [
            'id',
            'title',
            'image',
            'uploaded_at'
        ]

        read_only_fields = [
            'id',
            'uploaded_at'
        ]