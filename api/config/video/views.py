
import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.shortcuts import get_object_or_404
from .models import Video
from django.contrib.auth.models import User
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

# 1. CREATE VIDEO
@csrf_exempt
def create_video(request):
    if request.method == "POST":
        try:
            body = json.loads(request.body)

            video = Video.objects.create(
                title=body["title"],
                description=body.get("description", ""),
                thumbnail=body["thumbnail"],
                video_url=body["video_url"],
                channel_name=body["channel_name"]
            )

            return JsonResponse({
                "message": "Video created successfully",
                "id": video.id
            }, status=201)

        except (json.JSONDecodeError, KeyError, TypeError):
            return JsonResponse(
                {"error": "Invalid video data"},
                status=400
            )

    return JsonResponse({"error": "Method not allowed"}, status=405)


# 2. FETCH ALL VIDEOS
def fetch_all_videos(request):
    if request.method == "GET":
        videos = Video.objects.all().order_by("-uploaded_at")

        data = []
        for video in videos:
            data.append({
                "id": video.id,
                "title": video.title,
                "description": video.description,
                "thumbnail": video.thumbnail,
                "video_url": video.video_url,
                "channel_name": video.channel_name,
                "views": video.views,
                "uploaded_at": video.uploaded_at.isoformat()
            })

        return JsonResponse(data, safe=False)

    return JsonResponse({"error": "Method not allowed"}, status=405)


# 3. FETCH ONE VIDEO
def fetch_one_video(request, id):
    if request.method == "GET":
        video = get_object_or_404(Video, id=id)

        data = {
            "id": video.id,
            "title": video.title,
            "description": video.description,
            "thumbnail": video.thumbnail,
            "video_url": video.video_url,
            "channel_name": video.channel_name,
            "views": video.views,
            "uploaded_at": video.uploaded_at.isoformat()
        }

        return JsonResponse(data)

    return JsonResponse({"error": "Method not allowed"}, status=405)


# 4. UPDATE VIDEO
@csrf_exempt
def update_video(request, id):
    if request.method == "PUT":
        video = get_object_or_404(Video, id=id)

        try:
            body = json.loads(request.body)

            video.title = body.get("title", video.title)
            video.description = body.get("description", video.description)
            video.thumbnail = body.get("thumbnail", video.thumbnail)
            video.video_url = body.get("video_url", video.video_url)
            video.channel_name = body.get("channel_name", video.channel_name)

            video.save()

            return JsonResponse({
                "message": "Video updated successfully"
            })

        except (json.JSONDecodeError, TypeError):
            return JsonResponse(
                {"error": "Invalid video data"},
                status=400
            )

    return JsonResponse({"error": "Method not allowed"}, status=405)


# 5. DELETE VIDEO
@csrf_exempt
def delete_video(request, id):
    if request.method == "DELETE":
        video = get_object_or_404(Video, id=id)
        video.delete()

        return JsonResponse({
            "message": "Video deleted successfully"
        })

    return JsonResponse({"error": "Method not allowed"}, status=405)



@csrf_exempt
def fetch_shorts(request):

    if request.method == "GET":

        shorts = Video.objects.filter(is_short=True)

        data = []

        for video in shorts:
            data.append({
                "id": video.id,
                "title": video.title,
                "description": video.description,
                "thumbnail": video.thumbnail,
                "video_url": video.video_url,
                "channel_name": video.channel_name,
                "views": video.views,
                "is_short": video.is_short,
            })

        return JsonResponse(data, safe=False)

    return JsonResponse({"error": "GET method only"}, status=405)



@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):

    name = request.data.get('name')
    email = request.data.get('email')
    password = request.data.get('password')

    if not name or not email or not password:
        return Response(
            {"error": "All fields are required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(email__iexact=email).exists():
        return Response(
            {"error": "Email already registered"},
            status=status.HTTP_400_BAD_REQUEST
        )

    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
        first_name=name
    )

    return Response(
        {
            "message": "Registration successful",
            "user_id": user.id,
            "name": user.first_name,
            "email": user.email
        },
        status=status.HTTP_201_CREATED
    )
