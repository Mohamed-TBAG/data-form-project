from django.conf import settings
import os
from django.http import JsonResponse
from rest_framework.views import APIView
from django.contrib.auth import authenticate, logout, login
from rest_framework.request import Request as ReqFeg
from .models import Rating
from rest_framework.decorators import permission_classes
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth.models import User
from django.forms.models import model_to_dict
from django.db.models.fields.files import FieldFile


class Landing(APIView):
    def get(self, request: ReqFeg):
        resp = JsonResponse(
            {'status': "ok", "csrftoken": request._request.COOKIES.get("csrftoken") or None})
        if (request.user.is_authenticated):
            resp.status_code = 208
            return resp
        resp.status_code = 200
        return resp


class LoginView(APIView):
    def post(self, request):
        Jsondata = request.data
        username = Jsondata.get('username')
        password = Jsondata.get('password')
        user = authenticate(username=username, password=password)
        if user:
            login(request, user)
            response = JsonResponse(
                {"status": "ok", "username": username}, status=200)
            return response
        else:
            return JsonResponse({'error': 'Username or password is incorrect'}, status=200)


class LogoutVIew(APIView):
    def get(self, request):
        logout(request)
        return JsonResponse({"status": "ok"}, status=200)


@permission_classes([IsAuthenticated])
class SaveData(APIView):
    def post(self, request: ReqFeg):
        try:
            data: dict = {}
            files: dict = {}
            user_folder = os.path.join(
                settings.MEDIA_ROOT, str(request.user.pk))
            os.makedirs(user_folder, exist_ok=True)
            for key, val in request.FILES.items():
                if val == "":
                    continue
                else:
                    print(key)
                    file_ext = os.path.splitext(
                        val.name)[1]
                    file_path = os.path.join(user_folder, f"{key}{file_ext}")

                    with open(file_path, "wb+") as destination:
                        for chunk in val.chunks():
                            destination.write(chunk)
                    files[key] = file_path
            for key, val in request.data.items():
                if val == "":
                    continue
                else:
                    data[key] = val
            for key, val in data.items():
                if val == "on":
                    data[key] = True
                elif val == "off":
                    data[key] = False
            data.update(files)
            if Rating.objects.filter(user=request.user).exists():
                Rating.objects.filter(user=request.user).update(**data)
            else:
                obj = Rating.objects.create(user=request.user, **data)
                obj.save()

            return JsonResponse({"status": "ok"}, status=200)
        except Exception as e:
            print(e)
            return JsonResponse({"status": "error", "error": str(e)}, status=500, safe=False)


@permission_classes([IsAuthenticated])
class ShowData(APIView):
    def get(self, request: ReqFeg):
        try:
            obj2 = Rating.objects.filter(user=request.user).first()
            if not obj2:
                return JsonResponse({"status": "ok", "info": {}}, status=200, safe=False)
            d = {}
            data = model_to_dict(obj2)
            for key, v in data.items():
                if key == "user":
                    d[key] = str(User.objects.filter(id=v).first().username)
                elif not v or str(v).strip() == "":
                    continue
                elif isinstance(v, FieldFile):
                    d[key] = os.path.basename(v.name)
                else:
                    d[key] = v
            return JsonResponse({"status": "ok", "info": d}, status=200, safe=False)
        except Exception as e:
            print(e)
            return JsonResponse({"status": "error", "error": str(e)}, status=500, safe=False)
