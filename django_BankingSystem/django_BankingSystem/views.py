from django.shortcuts import render, redirect
from bank.models import Account, Transaction

def index(request):
    if request.method == 'GET':
        return render(request, 'index.html')
    else:
        acc = Account.objects.filter(accountNumber = request.POST['accountNumber']).first()
        if acc:
            print(f'this account was already existed')
            return render(request, 'index.html', {'isExist':True})
    
        newAcc = Account(accountNumber = request.POST['accountNumber'], fullname=request.POST['fullname'],
                         address = request.POST['address'], gender=request.POST['gender'], balance=request.POST['balance']
                                            )
        newAcc.save()
        return render(request, 'index.html',{'isSuccess':True})

def withdraw(request):
    if request.method == 'GET':
        return render(request, 'withdraw.html')
    if request.method == 'POST':
        account = Account.objects.filter(accountNumber = request.POST['accountNumber']).first()
        if not account:
             return render(request, 'withdraw.html',{'isNoAcc': True})
        balance = float(account.balance) - float(request.POST['amount']) 
        if balance < 0:
             print("not enough balance")
             return render(request, 'withdraw.html',{'notEnough': True, 'balance': account.balance})
        transaction = Transaction(accountNumber = request.POST['accountNumber'],
                                  transactionType = request.POST['transactionType'],
                                  amount = request.POST['amount'],
                                  balanceAfter = balance
                                  )
        transaction.save()
        
        return render(request, 'withdraw.html',{'isSuccess': True, 'balance':balance})
    
def deposit(request):
    if request.method == 'GET':
        return render(request, 'deposit.html')
    if request.method == 'POST':
        account = Account.objects.filter(accountNumber = request.POST['accountNumber']).first()
        if not account:
             return render(request, 'deposit.html',{'isNoAcc': True})
        balance = float(account.balance) + float(request.POST['amount']) 
        if balance < 0:
             print("not enough balance")
             return render(request, 'deposit.html',{'notEnough': True, 'balance': account.balance})
        transaction = Transaction(accountNumber = request.POST['accountNumber'],
                                  transactionType = request.POST['transactionType'],
                                  amount = request.POST['amount'],
                                  balanceAfter = balance
                                  )
        transaction.save()
        
        return render(request, 'deposit.html',{'isSuccess': True, 'balance':balance})
    
def transaction(request):
    transaction = Transaction.objects.all().values()
    if request.method == 'GET':
        return render(request, 'transaction.html',{'transaction': transaction})
    if request.method == 'POST':
        tr = Transaction.objects.filter(id=request.POST['id']).first()
        tr.delete()
        return render(request, 'transaction.html',{'transaction': transaction})