from django.contrib import admin
from .models import User, GalaDB, KainDB,FindPartnerDB
# Register your models here.
admin.site.register(User)
admin.site.register(GalaDB)
admin.site.register(KainDB)
admin.site.register(FindPartnerDB)