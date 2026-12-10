from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import (
    AllowAny,
    IsAuthenticated
)
from rest_framework.authtoken.models import Token
from rest_framework.parsers import (
    MultiPartParser,
    FormParser
)

from .models import Photo
from .serializers import (
    UserSerializer,
    PhotoSerializer
)


class RegisterView(generics.CreateAPIView):

    serializer_class = UserSerializer
    permission_classes = [AllowAny]


class PhotoListCreateView(generics.ListCreateAPIView):

    serializer_class = PhotoSerializer
    permission_classes = [IsAuthenticated]

    parser_classes = [
        MultiPartParser,
        FormParser
    ]

    def get_queryset(self):
        return Photo.objects.filter(
            user=self.request.user
        ).order_by('-uploaded_at')

    def perform_create(self, serializer):
        serializer.save(
            user=self.request.user
        )


class LogoutView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):
        Token.objects.filter(
            user=request.user
        ).delete()

        return Response({
            "message": "Logged out"
        })