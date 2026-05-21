from urllib import request

from django.shortcuts import render
# create a view function to render the home page 
# Create your views here.
def assignment(request):
    return render(request , 'myapp/assignment.html')

def dashboard(request):
    return render(request,'myapp/dashboard.html')

def attendance(request):
    return render(request,'myapp/attendance.html')

def habits(request):
    return render(request,'myapp/habits.html')

def index(request):
    return render(request,'myapp/index.html')

def study_planner(request):
    return render(request,'myapp/study-planner.html')


def timetable(request):
    return render(request,'myapp/timetable.html')




