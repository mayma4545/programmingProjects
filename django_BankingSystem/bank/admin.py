from django.contrib import admin
from bank.models import Transaction, Account
# Register your models here.
admin.site.register(Transaction)
admin.site.register(Account)