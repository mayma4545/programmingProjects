from django.shortcuts import render, redirect
from product_records.models import *
from product_records.form import *

def index(request):
    if request.method == "GET":
        return render(request, "index.html", {"isSuccess": False})
    if request.method == "POST":
        form = ProductForm(request.POST)
        if form.is_valid():
            form.save()
            return render(request, "index.html", {"isSuccess": True})
        else:
            return render(request, "index.html", {"isSuccess": False})
            
def productList(request):
    if request.method == "GET":
        product = Products.objects.all().values()
        return render(request, "productList.html", {'products': product})
    
def delete(request, item_id):
    data = Products.objects.filter(id=item_id).first()
    if data:
        print(data.productName)
        data.delete()
        return redirect('/product')
    else:
        return redirect("/")

def update(request, item_id):
    if request.method == "GET":
         print(item_id)
         data = Products.objects.filter(id=item_id).first()
         return render(request, "index.html", {"isSuccess": False, "product": data})
    if request.method == "POST":
        product = Products.objects.filter(id=item_id).first()
        typeData = request.POST.get("productType")
        name = request.POST['productName']
        pType = typeData if typeData else product.productType
        price = request.POST['price']
        quantity = request.POST['quantity']
        form = ProductForm(request.POST)
        if form.is_valid():
           print(request.POST)
           product.productName = name
           product.productType = pType
           product.price = price 
           product.quantity = quantity
           product.save()
           return redirect('/product')
        else:
            return redirect('/product') 

         