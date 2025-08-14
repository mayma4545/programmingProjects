from django.db import models

# User model
class User(models.Model):
    firstname = models.CharField(max_length=100, blank=True)
    middlename = models.CharField(max_length=100, blank=True)
    lastname = models.CharField(max_length=100, blank=True)
    gender = models.CharField(max_length=100, blank=True)
    address = models.CharField(max_length=250, default="masbate city")
    age = models.IntegerField(blank=True, null=True)
    username = models.CharField(max_length=100)
    password = models.CharField(max_length=30)  # Password handling could be improved
    date = models.DateField(auto_now_add=True)
    jowa = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True)
    profile = models.ImageField(default="apollo.jpg", null=True, blank=True)

    def __str__(self):
        return f"{self.firstname} {self.lastname}"  # More useful string representation

# GalaDB model
class GalaDB(models.Model):
    location = models.TextField()
    when = models.CharField(max_length=100)
    status = models.TextField(null=True)
    isDone = models.BooleanField()
    From = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name='gala_from')
    To = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name='gala_to')
    date = models.DateField(auto_now_add=True)  
    message = models.TextField(null=True)


class KainDB(models.Model):
    foodType = models.TextField()
    foods = models.TextField()
    when = models.CharField(max_length=100, null=True)
    status = models.TextField(null=True)
    isDone = models.BooleanField()
    From = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name='kain_from')  # Unique related_name
    To = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name='kain_to')
    date = models.DateField(auto_now_add=True)  
    message = models.TextField(null=True)
  
class FindPartnerDB(models.Model):
    requester = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name="user_id")
    targetUser = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name="user_name")
    date = models.DateField(auto_now_add=True)