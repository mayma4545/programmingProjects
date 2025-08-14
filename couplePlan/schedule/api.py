from .models import User, KainDB, GalaDB,FindPartnerDB
from django.db.models import Q
from django.http import JsonResponse
import json

def requestPageApi(request):
      if request.method == "GET":
        ssd = request.session.get("id")
        request.session["id"] = ssd
        user = User.objects.filter(id=ssd).first()
        print("user ", user)
        kain = KainDB.objects.filter(Q(From = user) | Q(From = user.jowa))
        gala = GalaDB.objects.filter(Q(From = user) | Q(From = user.jowa))
        kain1 = []
        gala1 = []
        jsonKain = kain.values()
        jsongala = gala.values()
        for i in jsonKain:
            kain1.append(i)
        for j in jsongala:
            gala1.append(j)
            kain1.reverse()
            gala1.reverse()
        # print(kain1)
        return JsonResponse({"kain":kain1, "gala": gala1})
      
def accept(request):
    if request.method == "POST":
       try:
        body = json.loads(request.body)
        print(body['type'])
        if body['type'] == 'kain':
           kain = KainDB.objects.get(id=body['id'])
           kain.status = "accepted"
           kain.save()
        if body['type'] == 'gala':
           gala = GalaDB.objects.get(id=body['id'])
           gala.status = "accepted"
           gala.save()
        return JsonResponse({"message":'sucess'})
       except Exception as e:
          print(e)
def deleteRequest(request):
   if request.method == "POST":
       try:
        body = json.loads(request.body)
        if body['type'] == 'kain':
           kain = KainDB.objects.get(id=body['id'])
           kain.delete()
        if body['type'] == 'gala':
           gala = GalaDB.objects.get(id=body['id'])
           gala.delete()
           
        return JsonResponse({"message":'sucess'})
       except Exception as e:
          print(e)

def searchPartner(request):
   if request.method == "GET":
      user = User.objects.all().values()
      users = list(user)
    
      return JsonResponse({"users": users})

def findPartner(request):
   if request.method == "GET":
      user_id = request.GET.get("id")
      user = User.objects.filter(id=user_id).first()
      partner = list(FindPartnerDB.objects.filter(requester=user).values())
      partner2 = list(FindPartnerDB.objects.filter(targetUser=user).values())
      print(partner)
      print(partner2)
   
      return JsonResponse({'yours':partner,"them": partner2})
   if request.method == "POST":
      return JsonResponse({'msg': 'hi'})
   
def selectPartner(request):
   if request.method == "POST":
      body = json.loads(request.body) 
      myId = body["myId"]
      partnerId = body['partner']
      user = User.objects.filter(id=myId).first()
      partner = User.objects.filter(id=partnerId).first()
      user.jowa = partner
      partner.jowa = user
      print(f'{user.firstname} is now jowa of {partner.firstname}')
      user.save()
      partner.save()
      return JsonResponse({"message":"success"})
def choosePartner(request):
   if request.method == "POST":
      body = json.loads(request.body) 
      user = User.objects.filter(id=body["myId"]).first()
      partner = User.objects.filter(id=body['partner']).first()
      p = FindPartnerDB(requester = user, targetUser = partner)
      p.save()
      print("Save success")
      return JsonResponse({'message':'success'})