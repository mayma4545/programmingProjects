from django.db import models

# Create your models here.
class Person(models.Model):
    firstname = models.TextField(blank=True)
    lastname = models.TextField(blank=True)
    middlename = models.TextField(blank=True)
    age = models.TextField(blank=True)
    gender = models.TextField(blank=True)
    address = models.TextField(blank=True)
    profile = models.ImageField(blank=True)

class Foods(models.Model):
    foodName = models.TextField(blank=True)
    description = models.TextField(blank=True)
    date = models.DateField(auto_now_add=True)
    
class Hobbies(models.Model):
    name = models.TextField(blank=True)
    description = models.TextField(blank=True)
    date = models.DateField(auto_now_add=True)
    