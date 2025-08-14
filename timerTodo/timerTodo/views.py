from django.http import JsonResponse
from django.shortcuts import render
def index(request):
    if request.method == "GET":
        return render(request, 'index.html')

def data(request):
    return JsonResponse({'data':'gu'})