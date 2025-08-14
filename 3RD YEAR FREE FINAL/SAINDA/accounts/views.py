from django.shortcuts import render, redirect
from django.contrib.auth.views import LoginView
from django.contrib.auth.decorators import login_required
from .forms import CustomUserCreationForm

def register(request):
    if request.method == 'POST':
        user_form = CustomUserCreationForm(request.POST)
        if user_form.is_valid():
            user = user_form.save()
            profile = profile_form.save(commit=False)
            profile.user = user
            profile.save()
            return redirect('login')
    else:
        user_form = CustomUserCreationForm()
    return render(request, 'accounts/register.html', {'user_form': user_form})

class CustomLoginView(LoginView):
    template_name = 'accounts/login.html'

@login_required
def home(request):
    return render(request, 'accounts/home.html')
