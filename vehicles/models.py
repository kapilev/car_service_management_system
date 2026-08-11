from django.db import models
from accounts.models import CustomUser
# Create your models here.

class Car(models.Model):
    user=models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE,
        related_name='cars'
    )
    car_brand=models.CharField(max_length=100)
    car_model=models.CharField(max_length=100)
    car_number=models.CharField(max_length=20,unique=True)

    def __str__(self):
        return f"{self.car_brand} {self.car_model} {self.car_number}"
