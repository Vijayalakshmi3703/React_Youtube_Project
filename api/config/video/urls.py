
from django.urls import path
from . import views

urlpatterns = [
    # 1. Create
    path("videos/create/", views.create_video, name="create_video"),

    # 2. Fetch All
    path("videos/", views.fetch_all_videos, name="fetch_all_videos"),

    # 3. Fetch One
    path("videos/<int:id>/", views.fetch_one_video, name="fetch_one_video"),

    # 4. Update
    path("videos/update/<int:id>/", views.update_video, name="update_video"),

    # 5. Delete
    path("videos/delete/<int:id>/", views.delete_video, name="delete_video"),

    # 6. Shorts
    path("shorts/", views.fetch_shorts, name="fetch_shorts"),
    path("register/", views.register_user, name="register_user"),   
]
