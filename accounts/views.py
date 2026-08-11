from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .permissions import IsAdminRole

from .serializers import UserSerializer,RegisterSerializer
from .models import CustomUser

class RegisterView(generics.CreateAPIView):
    queryset=CustomUser.objects.all()
    serializer_class=RegisterSerializer

    
class UserListView(generics.ListAPIView):
    queryset=CustomUser.objects.all()
    serializer_class=UserSerializer
    permission_classes = [IsAuthenticated, IsAdminRole]