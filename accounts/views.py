from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages


# HOME PAGE
def index(request):
    return render(request, "index.html")


# SIGNUP
def signup_view(request):

    if request.method == "POST":

        name = request.POST.get("name")
        email = request.POST.get("email")
        password = request.POST.get("password")

        # Check existing user
        if User.objects.filter(username=email).exists():
            messages.error(request, "Account already exists!")
            return redirect("index")

        # Create user
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=name
        )

        user.save()

        messages.success(request, "Account created successfully!")
        return redirect("index")

    return redirect("index")


# LOGIN
def login_view(request):

    if request.method == "POST":

        email = request.POST.get("email")
        password = request.POST.get("password")

        user = authenticate(
            request,
            username=email,
            password=password
        )

        if user is not None:
            login(request, user)
            return redirect("dashboard")

        else:
            messages.error(request, "Invalid email or password!")
            return redirect("index")

    return redirect("index")


# LOGOUT
def logout_view(request):
    logout(request)
    return redirect("index")