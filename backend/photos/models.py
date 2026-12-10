from django.db import models
from django.contrib.auth.models import User


class Photo(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="photos"
    )

    title = models.CharField(
        max_length=255,
        blank=True
    )

    image = models.ImageField(
        upload_to="photos/"
    )

    uploaded_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.title or self.image.name