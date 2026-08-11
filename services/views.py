from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import ServiceRequest
from .serializers import ServiceRequestSerializer
from accounts.permissions import IsAdminRole

class ServiceRequestListCreateView(generics.ListCreateAPIView):
    permission_classes=[IsAuthenticated]
    serializer_class=ServiceRequestSerializer
    
    def get_queryset(self):
        user = self.request.user
        queryset = ServiceRequest.objects.all()
        if getattr(user, 'role', None) == 'ADMIN':
            status = self.request.query_params.get('status')
            if status:
                queryset = queryset.filter(status=status)
            return queryset
        return queryset.filter(user=user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class ServiceRequestUpdateView(generics.UpdateAPIView):
    queryset=ServiceRequest.objects.all()
    serializer_class=ServiceRequestSerializer
    permission_classes=[IsAuthenticated,IsAdminRole]