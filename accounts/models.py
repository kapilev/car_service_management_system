from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser

class CustomUser(AbstractUser):
        ROLE_CHOICES=[('ADMIN','Admin'),('CUSTOMER','Customer')]
        email=models.EmailField(unique=True)
        phone=models.CharField(max_length=12)
        role=models.CharField(max_length=10,choices=ROLE_CHOICES,default='CUSTOMER')
        USERNAME_FIELD='email'
        REQUIRED_FIELDS=['username']

        def __str__(self):
                return self.email