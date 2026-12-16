from django.shortcuts import render

# Create your views here.
def home(request):
    return render(request,"home.html")

def about(request):
    return render(request,"About.html")

def services(request):
    return render(request,"Services.html")

def contact(request):
    return render(request,"Contact.html")