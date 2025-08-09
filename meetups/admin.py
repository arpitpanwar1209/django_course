"""from django.contrib import admin
from .models import Meetup

@admin.register(Meetup)
class MeetupAdmin(admin.ModelAdmin):
    list_display = ('title', 'location')
    prepopulated_fields = {'slug': ('title',)}"""

from django.contrib import admin
from .models import Meetup

class MeetupAdmin(admin.ModelAdmin):
    list_display = ('title','slug', 'location')  # You can add 'organizer' here
    #sprepopulated_fields = {'slug': ('title',)}
    search_fields = ('title', 'location', 'slug')  
    list_filter = ('location',)

admin.site.register(Meetup, MeetupAdmin)

