from django.urls import path
from .profile import LoginView, LogoutVIew, Landing, SaveData, ShowData
urlpatterns = [
    path("auth/login/", LoginView.as_view(), name="login"),
    path("auth/logout/", LogoutVIew.as_view(), name="logout"),
    path("auth/landing/", Landing.as_view(), name="landing"),
    path("save/", SaveData.as_view(), name="savedata"),
    path("show/", ShowData.as_view(), name="showdata"),
]
