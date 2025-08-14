from django.shortcuts import render, redirect
from .models import Activity

def search_code(request):
    activity = None
    code = ''
    if request.method == 'POST':
        code = request.POST.get('search_code', '').strip().upper()
        if code:
            activity = Activity.objects.filter(unique_code=code).first()
            if activity:
                return redirect('review', code=code)
    return render(request, 'main/search_code.html', {'code': code, 'activity': activity})
