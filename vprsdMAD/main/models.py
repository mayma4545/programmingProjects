from django.db import models
import uuid

# Create your models here.

class Activity(models.Model):
    station = models.CharField(max_length=100)
    section = models.CharField(max_length=100)
    type = models.CharField(max_length=100)
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    special_dates = models.TextField(blank=True, null=True)  # Stores pretty or comma-separated dates
    remarks = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    unique_code = models.CharField(max_length=12, unique=True, blank=True, null=True)

    def __str__(self):
        if self.special_dates:
            return f"{self.station} - {self.section} - {self.type} (Special: {self.special_dates})"
        return f"{self.station} - {self.section} - {self.type} ({self.start_date})"
