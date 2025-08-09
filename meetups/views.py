from django.shortcuts import render, get_object_or_404
from .models import Meetup

def index(request):
    meetups = Meetup.objects.all()
    return render(request, 'meetups/index.html', {
        'meetups': meetups
    })

def meetup_detail(request, meetup_slug):
    try:
        meetup = get_object_or_404(Meetup, slug=meetup_slug)
        return render(request, 'meetups/meetup-detail.html', {
            'meetup_title': meetup.title,
            'meetup_description': meetup.description,
            #'meetup_date': meetup.date,
            'meetup_image': meetup.image.url,
            'meetup_location': meetup.location,
        })
    except Exception as exc:
        return render(request, 'meetups/meetup-detail.html', {
            'meetup-found': False,
    
    })
