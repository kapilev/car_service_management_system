from django.db import models
from accounts.models import CustomUser
from vehicles.models import Car
# Create your models here.

class ServiceRequest(models.Model):
        STATUS_CHOICES=[
                ('PENDING','Pending'),
                ('IN_PROGRESS','In Progress'),
                ('COMPLETED','Completed'),
                ('REJECTED','Rejected'),
        ]
        SERVICES_CHOICES=[
                ('OIL_CHANGE','Oil Change'),
                ('ENGINE_REPAIR','Engine Repair'),
                ('BRAKE_SERVICES','Brake Services'),
                ('CAR_WASH','Car Wash'),
                ('GENERAL_SERVICES','General Services'),
        ]
        user=models.ForeignKey(
                CustomUser,
                on_delete=models.CASCADE,
                related_name="service_request"
        )
        car=models.ForeignKey(
                Car,
                on_delete=models.CASCADE,
                related_name='service_request'
        )

        service_type=models.CharField(max_length=50,choices=SERVICES_CHOICES)

        request_date=models.DateTimeField(auto_now_add=True)

        status=models.CharField(max_length=20,choices=STATUS_CHOICES,default='PENDING')

        def __str__(self):
                return f"{self.car.car_number} {self.service_type}"