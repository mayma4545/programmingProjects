from django.shortcuts import render, redirect, get_object_or_404
from .forms import ActivityForm
from .models import Activity
from django.utils import timezone
from datetime import date
import uuid
from .views_search_code import search_code

def home(request):
    return render(request, 'main/index.html')

def sitecreator(request):
    return render(request, 'main/sitecreator.html')

def forecasting(request):
    station = request.GET.get('station', '')
    section = 'FORECASTING'
    return render(request, 'main/forecasting.html', {
        'station': station,
        'section': section,
    })

def observation(request):
    station = request.GET.get('station', '')
    section = 'OBSERVATION'
    return render(request, 'main/observation.html', {
        'station': station,
        'section': section,
    })

def engineering(request):
    station = request.GET.get('station', '')
    section = 'ENGINEERING'
    return render(request, 'main/engineering.html', {
        'station': station,
        'section': section,
    })

def planning(request):
    station = request.GET.get('station', '')
    section = 'PLANNING'
    return render(request, 'main/planning.html', {
        'station': station,
        'section': section,
    })

def details(request):
    station = request.GET.get('station', '')
    section = request.GET.get('section', '')
    type_ = request.GET.get('type', '')
    today = date.today()
    if request.method == 'POST':
        form = ActivityForm(request.POST)
        if form.is_valid():
            activity = form.save(commit=False)
            if not hasattr(activity, 'unique_code') or not activity.unique_code:
                activity.unique_code = str(uuid.uuid4())[:8].upper()
            activity.save()
            if 'submit_photos' in request.POST:
                return redirect('photos', activity_id=activity.id)
            else:
                return redirect('review', code=activity.unique_code)
    else:
        form = ActivityForm(initial={
            'station': station,
            'section': section,
            'type': type_,
        })
    return render(request, 'main/details.html', {
        'form': form,
        'station': station,
        'section': section,
        'type': type_,
        'today': today,
    })

def photos(request, activity_id=None):
    activity = get_object_or_404(Activity, id=activity_id) if activity_id else None
    can_upload = True
    if activity and timezone.now().date() < activity.start_date:
        can_upload = False
    if request.method == 'POST' and can_upload:
        # handle photo upload here
        return redirect('home')
    return render(request, 'main/photos.html', {
        'activity': activity,
        'can_upload': can_upload,
        'station': activity.station if activity else '',
        'section': activity.section if activity else '',
        'type': activity.type if activity else '',
        'start_date': activity.start_date if activity else '',
    })

def otherdetails(request):
    station = request.GET.get('station', '')
    section = request.GET.get('section', '')
    return render(request, 'main/otherdetails.html', {
        'station': station,
        'section': section,
    })

def review(request, code):
    activity = Activity.objects.filter(unique_code=code).first()
    return render(request, 'main/review.html', {'code': code, 'activity': activity})

