from django.shortcuts import render, redirect
from django.http import JsonResponse
from camolo.models import Person,Foods, Hobbies
from django.core.files.storage import default_storage

def home(request):
    if request.method == 'GET':
        jess = Person.objects.all().first()
        data = {
            'firstname': jess.firstname,
            'lastname': jess.lastname,
            'address':jess.address,
            'profile': jess.profile,
            'age': jess.age,
        }
        return render(request, 'home.html', data)
    
def faveFoods(request):
    if request.method == 'GET':
        jess = Person.objects.all().first()
        food = Foods.objects.all().values()
        data = {
            'firstname': jess.firstname,
            'lastname': jess.lastname,
            'address':jess.address,
            'profile': jess.profile,
            'age': jess.age,
            'foods': food
        }
        return render(request, 'favoriteFoodPage.html', data)
    if request.method == 'POST':
        action = request.POST['action']
        if action == 'delete':
            foodId = request.POST['foodId']
            f = Foods.objects.filter(id=foodId).first()
            if not f:
                print(f'food does not exist')
                return redirect('/faveFoods')
            f.delete()
            return redirect('/faveFoods')
        if action == 'add':
            fd = Foods(foodName=request.POST['foodName'], description=request.POST['description'])
            fd.save()
            return redirect('/faveFoods')

def hobbies(request):
    
    if request.method == 'GET':
         jess = Person.objects.all().first()
         hobbies = Hobbies.objects.all().values()
         data = {
            'firstname': jess.firstname,
            'lastname': jess.lastname,
            'address':jess.address,
            'profile': jess.profile,
            'age': jess.age,
            'hobbies': hobbies
        }
         return render(request, 'hobbies.html', data)
    if request.method == 'POST':
        action = request.POST['action']
        if action == 'delete':
            hobId = request.POST['foodId']
            f = Hobbies.objects.filter(id=hobId).first()
            if not f:
                print(f'Hobby does not exist')
                return redirect('/hobbies')
            f.delete()
            return redirect('/hobbies')
        if action == 'add':
            fd = Hobbies(name=request.POST['name'], description=request.POST['description'])
            fd.save()
            return redirect('/hobbies')

def profile(request):
    if request.method == 'GET':
         jess = Person.objects.all().first()
         data = {
            'firstname': jess.firstname,
            'lastname': jess.lastname,
            'address':jess.address,
            'profile': jess.profile,
            'age': jess.age,
            'hobbies': hobbies
        }
         return render(request, 'profile.html', data)
    if request.method == 'POST':
         user = Person.objects.all().first()
         if 'file' in request.FILES:
                if default_storage.exists(user.profile.path):
                    default_storage.delete(user.profile.path)
                print(request.FILES['file'])
                user.profile = request.FILES['file']
                user.save()
                return JsonResponse({"message": "success"})
         else:
                print("no file uploaded")

def crush(request):
    jess = Person.objects.all().first()
    data = {
            'firstname': jess.firstname,
            'lastname': jess.lastname,
            'address':jess.address,
            'profile': jess.profile,
            'age': jess.age,
            'hobbies': hobbies
        }
    if request.method == 'GET':
        return render(request, 'crush.html', data)