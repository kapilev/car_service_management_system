from rest_framework import serializers
from .models import CustomUser

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=CustomUser
        fields=[
            'id',
            'username',
            'email',
            'phone',
            'role'
        ]

class RegisterSerializer(serializers.ModelSerializer):
    password=serializers.CharField(write_only=True)
    class Meta:
        model=CustomUser
        fields=[
            "id",
            "username",
            "email",
            "phone",
            "password"
        ]

    def create(self,validate_data):
        user=CustomUser.objects.create_user(
            username=validate_data["username"],
            email=validate_data["email"],
            phone=validate_data.get("phone", ""),
            password=validate_data["password"],
            role="CUSTOMER"
        )
        return user