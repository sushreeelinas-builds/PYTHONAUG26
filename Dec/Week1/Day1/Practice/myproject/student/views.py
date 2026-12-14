from django.shortcuts import render

# Create your views here.
def home(request):
    return render(request, 'home.html')

def About(request):
    return render(request,'About.html')

def Students(request):
    
    student_data = {
        'name': 'Sushree Elina Sahoo',
        'Gmail': 'sushreeelinas@gmail.com',
        'course': 'MCA',
        'college': 'GITAM Bhubaneswar'
    }
    return render(request,'Students.html',student_data)