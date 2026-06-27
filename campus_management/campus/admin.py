from django.contrib import admin
from .models import *

admin.site.register(User)
admin.site.register(Student)
admin.site.register(Staff)

@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):

    list_display = (

        "room_number",

        "room_type",

        "capacity",

        "occupied",

        "available",

        "status"

    )

    list_filter = (

        "room_type",

        "status"

    )

    search_fields = (

        "room_number",

    )
admin.site.register(HostelAllocation)
admin.site.register(Event)
admin.site.register(EventRegistration)
admin.site.register(Attendance)
admin.site.register(Leave)
admin.site.register(Complaint)
admin.site.register(Notice)
admin.site.register(Notification)
admin.site.register(ActivityLog)