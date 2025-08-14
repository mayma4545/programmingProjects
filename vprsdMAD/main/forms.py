from django import forms
from .models import Activity

STATION_CHOICES = [
    ('', 'Select Station'),
    ('Station 1', 'Station 1'),
    ('Station 2', 'Station 2'),
    ('Station 3', 'Station 3'),
    # Add more stations as needed
]

class ActivityForm(forms.ModelForm):
    station = forms.ChoiceField(choices=STATION_CHOICES, widget=forms.Select(attrs={'class': 'details-input details-full'}))
    class Meta:
        model = Activity
        fields = ['station', 'section', 'type', 'start_date', 'end_date', 'special_dates', 'remarks']
        widgets = {
            'start_date': forms.DateInput(attrs={'type': 'date'}),
            'end_date': forms.DateInput(attrs={'type': 'date'}),
            'remarks': forms.Textarea(attrs={'class': 'details-remarks'}),
        }
