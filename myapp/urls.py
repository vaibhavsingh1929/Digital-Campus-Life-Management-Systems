from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('assignment/', views.assignment, name='assignment'),
    path('attendance/', views.attendance, name='attendance'),
    path('habits/', views.habits, name='habits'),
    path('dashboard/', views.dashboard, name='dashboard'),
    path('study-planner/', views.study_planner, name='study_planner'),
    path('timetable/', views.timetable, name='timetable'),

]
