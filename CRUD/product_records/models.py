from django.db import models

class Products(models.Model):
    productName = models.CharField(max_length=100)
    productType = models.CharField(max_length=100)
    price = models.IntegerField()
    quantity = models.IntegerField()
    date = models.DateField(auto_now_add=True)
    
