from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser
import pymupdf 
from .serializers import ResumeSerializer

class ResumeUploadView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        upload_pdf = request.FILES.get('resume')

        if not upload_pdf:
            return Response(
                {'error': 'please upload a pdf'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            read_pdf = upload_pdf.read()
            with pymupdf.open(stream=read_pdf, filetype='pdf') as doc:
                extracted_text = ""
                for pg in doc:
                    extracted_text += pg.get_text()
        
        except Exception:
            return Response(
                {'error': 'Only pdf format is accepted.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        data = {
            'targeted_role' : request.data.get('targeted_role'),
            'yoe' : request.data.get('yoe')
        }
        serializer = ResumeSerializer(data=data)
       
        if serializer.is_valid():
            serializer.save( user=request.user, extracted_text=extracted_text)

            return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            print("Serializer errors:", serializer.errors)

            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST )