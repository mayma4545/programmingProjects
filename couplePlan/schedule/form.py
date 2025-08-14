from django import forms
from .models import User, GalaDB, KainDB
class UserForms(forms.ModelForm):
    class Meta:
         model = User
         fields = [
                    "firstname", "lastname",
                    "middlename", "age",
                    "gender", "address",
                    "username","password"
                  ]

    def submit(self):
         print(f'Submit {self.cleaned_data['username']} and {self.cleaned_data['password']}')

class GalaForm(forms.ModelForm):
     class Meta:
          model = GalaDB
          fields = [
               "when", "message",
               "location"
          ]

class KainForm(forms.ModelForm):
     class Meta:
          model = KainDB
          fields = [
               "when", "foods",
               "message", "foodType"
          ]
