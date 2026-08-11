from rest_framework import generics
from .models import Car
from .serializers import CarSerializer
from rest_framework.permissions import IsAuthenticated

class CarListCreateView(generics.ListCreateAPIView):
    serializer_class = CarSerializer
    permission_classes=[IsAuthenticated]
    def get_queryset(self):
        return Car.objects.filter(user=self.request.user)
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)