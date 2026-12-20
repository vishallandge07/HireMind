from django.shortcuts import render, redirect
from .forms import ResumeForm
from django.contrib.auth.decorators import login_required
import pymupdf


@login_required
def dashboard(request):
    if request.method == 'POST':
        form = ResumeForm(request.POST, request.FILES)
        if form.is_valid():
            pdf_file = request.FILES['pdf']
            extracted_text = ""

            with pymupdf.open(stream=pdf_file.read(), filetype='pdf') as doc:
                for pg in doc:
                    extracted_text += pg.get_text()

            resume = form.save(commit=False)
            resume.user = request.user
            resume.extracted_text = extracted_text
            resume.save()
            return redirect('interview:generate_interview', resume_id=resume.id)
    else:
        form = ResumeForm()
    context = {
        'form' : form
    }
    return render(request, 'dash_board.html', context)



