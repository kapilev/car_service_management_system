from django.urls import path
from .views import ServiceRequestListCreateView,ServiceRequestUpdateView

urlpatterns=[
    path("",ServiceRequestListCreateView.as_view(),name="service-list"),
    path("<int:pk>",ServiceRequestUpdateView.as_view(),name="service-update"),
]