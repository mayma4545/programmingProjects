from django.shortcuts import render, redirect
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from .models import User, GalaDB, KainDB
from .form import UserForms, GalaForm, KainForm
from django.http import HttpResponse
from django.forms.models import model_to_dict
from django.db.models import Q
import json
from django.core.files.storage import default_storage
import ast
# Create your views here.
def Login(request):
    if request.method == "POST":
            try:
                query = User.objects.get(username = request.POST.get("username"))
                print(query)
                print("success")

                request.session["id"] = query.id
                return redirect("/schedule/home")
            except User.MultipleObjectsReturned:
                print("have a user")
            except User.DoesNotExist:
                print("This user  does not exist")
                return redirect("/schedule")            
    else:
        form = UserForms()
    context = {'form': form}
    print("not valid")
    return render(request, "schedule/login.html", context)

def success(request):
    return render(request, 'schedule/success.html')

def register(request):
    if request.method == "GET":
        arr = [
        # Masbate City
        "Anas, Masbate City, Masbate",
        "B. Titong, Masbate City, Masbate",
        "Bagumbayan, Masbate City, Masbate",
        "Ibingay, Masbate City, Masbate",
        "Kinamaligan, Masbate City, Masbate",
        "Nursery, Masbate City, Masbate",
        "Pating, Masbate City, Masbate",
        "Tugbo, Masbate City, Masbate",

        # Aroroy
        "Ambolong, Aroroy, Masbate",
        "Amoroy, Aroroy, Masbate",
        "Balawing, Aroroy, Masbate",
        "Bangon, Aroroy, Masbate",
        "Cabangcalan, Aroroy, Masbate",
        "Calanay, Aroroy, Masbate",
        "Lanang, Aroroy, Masbate",
        "Talabaan, Aroroy, Masbate",

        # Baleno
        "Barobaybay, Baleno, Masbate",
        "Buenavista, Baleno, Masbate",
        "Docol, Baleno, Masbate",
        "Tinapian, Baleno, Masbate",

        # Balud
        "Bongcanaway, Balud, Masbate",
        "Maninila, Balud, Masbate",
        "Mapili, Balud, Masbate",
        "Poblacion, Balud, Masbate",

        # Batuan
        "Burgos, Batuan, Masbate",
        "Cabugao, Batuan, Masbate",
        "Nasunduan, Batuan, Masbate",
        "Rizal, Batuan, Masbate",

        # Cataingan
        "Aguada, Cataingan, Masbate",
        "Divisoria, Cataingan, Masbate",
        "Madamba, Cataingan, Masbate",
        "Poblacion, Cataingan, Masbate",

        # Cawayan
        "Begia, Cawayan, Masbate",
        "Mactan, Cawayan, Masbate",
        "San Jose, Cawayan, Masbate",
        "Villa Hermosa, Cawayan, Masbate",

        # Claveria
        "Aguada, Claveria, Masbate",
        "Pasig, Claveria, Masbate",
        "Salvacion, Claveria, Masbate",
        "Quezon, Claveria, Masbate",

        # Dimasalang
        "Buenavista, Dimasalang, Masbate",
        "Cabangcalan, Dimasalang, Masbate",
        "Magsaysay, Dimasalang, Masbate",
        "San Vicente, Dimasalang, Masbate",

        # Esperanza
        "Guadalupe, Esperanza, Masbate",
        "Iligan, Esperanza, Masbate",
        "Poblacion, Esperanza, Masbate",
        "San Roque, Esperanza, Masbate",

        # Mandaon
        "Bugtong, Mandaon, Masbate",
        "Dayao, Mandaon, Masbate",
        "Libtong, Mandaon, Masbate",
        "San Juan, Mandaon, Masbate",

        # Milagros
        "Baclay, Milagros, Masbate",
        "Calumpang, Milagros, Masbate",
        "Pamangpangon, Milagros, Masbate",
        "San Isidro, Milagros, Masbate",

        # Mobo
        "Bagacay, Mobo, Masbate",
        "Balia-an, Mobo, Masbate",
        "Mabuhay, Mobo, Masbate",
        "Villahermosa, Mobo, Masbate",

        # Monreal
        "Cantorna, Monreal, Masbate",
        "MacArthur, Monreal, Masbate",
        "Real, Monreal, Masbate",
        "Togoron, Monreal, Masbate",

        # Palanas
        "Balocawe, Palanas, Masbate",
        "Nabangig, Palanas, Masbate",
        "Salvacion, Palanas, Masbate",
        "San Jose, Palanas, Masbate",

        # Pio V. Corpuz
        "Buenavista, Pio V. Corpuz, Masbate",
        "Calongongan, Pio V. Corpuz, Masbate",
        "Piñamarbuhan, Pio V. Corpuz, Masbate",
        "Salvacion, Pio V. Corpuz, Masbate",

        # Placer
        "Aguada, Placer, Masbate",
        "Katipunan, Placer, Masbate",
        "Manlut-Od, Placer, Masbate",
        "Poblacion, Placer, Masbate",

        # San Fernando
        "Benitinan, San Fernando, Masbate",
        "Buenavista, San Fernando, Masbate",
        "Progreso, San Fernando, Masbate",
        "Tugbo, San Fernando, Masbate",

        # San Jacinto
        "Bagacay, San Jacinto, Masbate",
        "Buenavista, San Jacinto, Masbate",
        "Calantas, San Jacinto, Masbate",
        "Poblacion, San Jacinto, Masbate",

        # San Pascual
        "Bagong Bayan, San Pascual, Masbate",
        "Boca Chica, San Pascual, Masbate",
        "Lumbang, San Pascual, Masbate",
        "Quintina, San Pascual, Masbate"
    ]
        arr.sort()
        lugar = {
        "places": arr

        }
        return render(request, "schedule/register.html",lugar )
    if request.method == "POST":
        user = UserForms(request.POST)
        
        if user.is_valid():
             user1 =  user.save()
             request.session["id"] = user1.id
             print(f'this is user: {user1.id}')
             return redirect("home")
        else:
            return redirect("register")
        
def home(request):
   if request.method == "GET":
    ssd = request.session.get("id")
    user = User.objects.filter(id=ssd).first()
    jowa = model_to_dict(user.jowa) if user.jowa else ""
    print(ssd)
    gala = GalaDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
    kain = KainDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
    userData = {
            "firstname": user.firstname.capitalize(),
            "middlename":user.middlename.capitalize(),
            "lastname": user.lastname.capitalize(),
            "jowa":jowa,
            "isJowa": True if jowa else False,
            "len": gala+kain
        }

    user1 = model_to_dict(user)

    for key in userData:
        user1[key] = userData[key]
    if ssd:
        return render(request, "schedule/homepage.html", user1)
    else:
        return redirect("/schedule")
@csrf_exempt 
def profilePage(request):
    if request.method == "GET":
        ssd = request.session.get("id")
        user = User.objects.filter(id=ssd).first()
        jowa = model_to_dict(user.jowa) if user.jowa else ""
        gala = GalaDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
        kain = KainDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
        userData = {
                "firstname": user.firstname.capitalize(),
                "middlename":user.middlename.capitalize(),
                "lastname": user.lastname.capitalize(),
                "jowa":jowa,
                "isJowa": True if jowa else False,
                "len": kain+gala
            }

        user1 = model_to_dict(user)

        for key in userData:
            user1[key] = userData[key]
        return render(request, "schedule/profile.html", user1)
    
    if request.method == "POST":
        try:
            ssd = request.POST["id"]
            print(request.POST['id'])
            user = User.objects.filter(id=ssd).first()
            # print(f'Body: {request.body}')
            if not user:
                print("no user!")
                return  JsonResponse({"message": "not success"})
            if 'file' in request.FILES:
                if default_storage.exists(user.profile.path):
                    default_storage.delete(user.profile.path)
                print(request.FILES['file'])
                user.profile = request.FILES['file']
                user.save()
                return JsonResponse({"message": "success"})
            else:
                print("no file uploaded")
            return JsonResponse({"message": "not success"})
        except Exception as e:
            print(e)
    
def galaView(request):
    if request.method == "GET":
        ssd = request.session.get("id")
        user = User.objects.filter(id=ssd).first()
        gala = GalaDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
        kain = KainDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
        userData = {
            "firstname": user.firstname.capitalize(),
            "middlename":user.middlename.capitalize(),
            "lastname": user.lastname.capitalize(),
            "isJowa": user.jowa,
            "len" : gala+kain
        }
        user1 = model_to_dict(user)
        for key in userData:
            user1[key] = userData[key]
        return render(request, "schedule/galaView.html", user1)
    
    # POST /
    if request.method == "POST":
        ssd = request.session.get("id")
        user = User.objects.filter(id=ssd).first()
        jowa = User.objects.filter(jowa = user).first()
        print(jowa.lastname)

        print("hiiiiii")
        form = GalaForm(request.POST)
        print(request.POST)
        if form.is_valid():
            gala = GalaDB(message = request.POST["message"], when = request.POST["when"], From = user, 
            To = jowa, isDone = False, status = "pending", location = request.POST['location'])
            gala.save()
            return redirect('/schedule/home/success')
        else:
            print("di na save")
            return redirect('/schedule/home/gala')
        
@csrf_exempt 
def kainView(request):
    if request.method == "GET":
        ssd = request.session.get("id")
        request.session["id"] = ssd
        user = User.objects.filter(id=ssd).first()
        gala = GalaDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
        kain = KainDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
        print(user)
        userData = {
            "firstname": user.firstname.capitalize(),
            "middlename":user.middlename.capitalize(),
            "lastname": user.lastname.capitalize(),
            "isJowa": user.jowa,
            "len": kain+gala
        }
        user1 = model_to_dict(user)
        for key in userData:
            user1[key] = userData[key]
        return render(request,"schedule/kain.html", user1)
    if request.method == "POST":
        body = json.loads(request.body)
        message = body.get("message")
        when = body.get("when")
        foods = body.get("foods")
        foodType = body.get("foodType")
        ssd = body.get("id")
        user = User.objects.filter(id=ssd).first()
        jowa = User.objects.filter(jowa = user).first()
      
        print(ssd)
        if request.body:
            print("SOMEONE MAKE whenOST REQUEST")
            kain = KainDB(message=message, when=when, 
                          From = user, To = jowa, foodType=foodType, foods=foods, isDone = False, status = "pending")
            kain.save()
            return JsonResponse({"message":"success"})
        else:
              print("di nag save")
              return JsonResponse({"message":"fail"})

def requestView(request):
    if request.method == "GET":
        ssd = request.session.get("id")
        print("this is id ",ssd)
        request.session["id"] = ssd
        user = User.objects.filter(id=ssd).first()
        print(user)
        jowa = user.jowa
        gala = GalaDB.objects.filter(Q(From = jowa) & Q(status = "pending")).count()
        kain = KainDB.objects.filter(Q(From = jowa) & Q(status = "pending")).count()
        userData = {
            "firstname": user.firstname.capitalize(),
            "middlename":user.middlename.capitalize(),
            "lastname": user.lastname.capitalize(),
            "isJowa": user.jowa,
            "jowa": jowa,
            "len": kain+gala
        }
        user1 = model_to_dict(user)
        for key in userData:
            user1[key] = userData[key]
        return render(request, "schedule/request.html", user1)

def successMessage(request):
    id = request.session.get("id")
    user = User.objects.filter(id=id).first()
    if not user:
        return HttpResponse("<h1>User not Found please login</h1>", status=404)
    user1 = model_to_dict(user)
    return render(request, "schedule/success.html", user1 )

def findPartner(request):
    if request.method == "GET":
        ssd = request.session.get("id")
        user = User.objects.filter(id=ssd).first()
        jowa = model_to_dict(user.jowa) if user.jowa else ""
        gala = GalaDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
        kain = KainDB.objects.filter(Q(From = user.jowa) & Q(status = "pending")).count()
        users = User.objects.all()
        userData = {
                "firstname": user.firstname.capitalize(),
                "middlename":user.middlename.capitalize(),
                "lastname": user.lastname.capitalize(),
                "jowa":jowa,
                "isJowa": True if jowa else False,
                "len": kain+gala,
                "users": users,
            }

        user1 = model_to_dict(user)

        for key in userData:
            user1[key] = userData[key]
        return render(request, "schedule/findPartner.html", user1)