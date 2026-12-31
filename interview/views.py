from .serializer import InterviewQuestionsSerializers
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404
from dashboard.models import Resume
from .services.gemini_service import generate_questions, evaluate_ans
from .models import InterviewQuestions
from rest_framework.response import Response
from rest_framework import status


class InterviewQuestionsView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        resume_id = request.data.get('resume_id')

        resume = get_object_or_404(Resume, id=resume_id, user=request.user)

        questions = generate_questions( resume_text = resume.extracted_text, 
                                       targeted_role = resume.targeted_role, 
                                       yoe = resume.yoe )

        saved_questions = []

        for index, question in enumerate(questions, start=1):
            saved_questions.append(
                InterviewQuestions.objects.create(
                    resume = resume,
                    question = question,
                    question_order = index
                )
            )
        serializer = InterviewQuestionsSerializers(saved_questions, many=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def get(self, request, resume_id):

        resume = get_object_or_404(Resume, id=resume_id, user=request.user)

        questions = resume.questions.order_by('question_order')

        serializer = InterviewQuestionsSerializers(questions, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)

class AnswerEvaluationView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, resume_id):
    
        # resume_id = request.data.get('resume_id')

        resume = get_object_or_404(Resume, id=resume_id, user=request.user)

        questions = resume.questions.all()

        user_ans = request.data.get('answers', [])

        for ans in user_ans:
            question = questions.get(id=ans['question_id'])
            question.answers = ans['answer']
            question.save(update_fields=['answers'])

        que_ans = []

        for question in questions:
            que_ans.append({
                'question_id': question.id,
                'question': question.question,
                'answer' : question.answers
            })

        evaluations = evaluate_ans(que_ans)

        for evaluation in evaluations:

            question = questions.get(id=evaluation['question_id'])
            question.evaluation = evaluation
            question.save(update_fields=['evaluation'])

        serializer = InterviewQuestionsSerializers(questions, many=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)



