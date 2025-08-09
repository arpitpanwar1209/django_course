"""from django.db import models

class Meetup(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    image = models.ImageField(upload_to='images', null=True, blank=True)
    location = models.CharField(max_length=255, null=True, blank=True)"""

from django.db import models

    

class Meetup(models.Model):
    title = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    image = models.ImageField(upload_to='meetups/images/')
    description = models.TextField()  # New field
    organizer = models.CharField(max_length=100)  # New field
    contact_email = models.EmailField()  # New field
    slug = models.SlugField(unique=True)
    

    def __str__(self):
        return f'{self.title} - {self.slug} - {self.location}'

