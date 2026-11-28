from django.db import models

# Create your models here.
class Video(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    thumbnail = models.URLField()
    video_url = models.URLField()
    channel_name = models.CharField(max_length=100)
    views = models.PositiveIntegerField(default=0)
    is_short = models.BooleanField(default=False)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'youtube_videos'
        
    def __str__(self):
        return self.title