from django.shortcuts import get_object_or_404, redirect, render
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from dashboard.models import Resume
from .models import InterviewQuestions
from .services.gemini_service import generate_questions, evaluate_ans


@login_required
def generate_interview(request, resume_id):

    resume = get_object_or_404(Resume, id=resume_id, user=request.user)

    try:
        
        questions = generate_questions(
            resume_text=resume.extracted_text,
            targeted_role=resume.targeted_role,
            yoe=resume.yoe
        )

        InterviewQuestions.objects.bulk_create([
            InterviewQuestions(
                resume=resume,
                question=question_s,
                question_order=order
            )
            for order, question_s in enumerate(questions, start=1)
        ])

        return redirect('interview:interview_page', resume_id=resume.id)

    except Exception as e:
        messages.error(
            request, 'Gemini is overloaded try again later!'
        )
        print("Error:", e)
        return redirect('dashboard')


def interview_page(request, resume_id):
    resume = get_object_or_404(Resume, id=resume_id, user=request.user)

    questions = resume.questions.order_by('question_order')

    context = {
        'resume' : resume,
        'questions' : questions
    }
    return render(request, 'interview.html', context)



def submit_ans(request, resume_id):
    resume = get_object_or_404(Resume, id=resume_id, user=request.user)
    questions = resume.questions.order_by('question_order')
    if request.method == 'POST':
        que_ans = []
        for question in questions:

            ans = request.POST.get(
                f'answer_{question.id}'
            )
            question.answers = ans
            question.save()

            que_ans.append({
                'question_id': str(question.id),
                'question' : question.question,
                'ans' : ans
            })

        try:
            evalutations = evaluate_ans(que_ans)

            for evals in evalutations:
                question = questions.get(
                    id = evals['question_id']
                )
                evals.pop('question_id')
                question.evaluation = evals
                question.save()
            return redirect('interview:result_page', resume_id=resume.id)
    
        except Exception as e:
            print('ERRORS:', e)

            messages.error(request, 'Gemini cannot evaluate!')

    return redirect('interview:interview_page', resume_id=resume.id)
     
@login_required
def result_page(request, resume_id):
    resume = get_object_or_404(Resume, id=resume_id, user=request.user)
    questions = resume.questions.order_by('question_order')

    context = {
        'resume':resume,
        'questions' : questions
    }
    return render(request, 'result_page.html', context)


