from django.http import JsonResponse


def handler_404(request, exception):
    message = f"No endpoint found at : {request.path}"
    return JsonResponse({"error": message}, status=404)


def handler_403(request, exception):
    message = "Forbidden, you must be authenticated"
    return JsonResponse({"error": message}, status=403)


def handler_500(request):
    message = "Internal server error"
    return JsonResponse({"error": message}, status=500)
