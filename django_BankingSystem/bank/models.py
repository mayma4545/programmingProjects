from django.db import models

# Create your models here.
class Account(models.Model):
    accountNumber = models.IntegerField(blank=True)
    fullname = models.TextField(blank=True)
    address = models.TextField(blank=True)
    gender = models.TextField(blank=True)
    balance = models.IntegerField(blank=True)

class Transaction(models.Model):
    accountNumber = models.IntegerField(blank=True)
    transactionType = models.TextField(blank=True)
    balanceAfter = models.IntegerField(blank=True)
    amount = models.IntegerField(blank=True)