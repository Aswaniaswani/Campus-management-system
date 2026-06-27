from django.db import models
from django.contrib.auth.models import AbstractUser
from django.conf import settings

# ==========================
# USER
# ==========================

class User(AbstractUser):

    ROLE_CHOICES = (
        ('ADMIN','Admin'),
        ('STAFF','Staff'),
        ('STUDENT','Student'),
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES
    )

    phone = models.CharField(
        max_length=15,
        blank=True
    )

# ==========================
# STUDENT
# ==========================

class Student(models.Model):

    STATUS = (
        ('ACTIVE','ACTIVE'),
        ('INACTIVE','INACTIVE')
    )

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    name = models.CharField(max_length=100)

    admission_number = models.CharField(
        max_length=30,
        unique=True
    )

    email = models.EmailField(unique=True)

    department = models.CharField(max_length=100)

    semester = models.IntegerField()

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default='ACTIVE'
    )

    photo = models.ImageField(
        upload_to='students/',
        blank=True,
        null=True
    )

    def __str__(self):
        return self.name


# ==========================
# STAFF
# ==========================

class Staff(models.Model):

    STATUS = (
        ("ACTIVE", "ACTIVE"),
        ("INACTIVE", "INACTIVE"),
    )

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    name = models.CharField(max_length=100)

    email = models.EmailField(unique=True)

    phone = models.CharField(max_length=15)

    department = models.CharField(max_length=100)

    designation = models.CharField(max_length=100)

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default="ACTIVE"
    )

    photo = models.ImageField(
        upload_to="staff/",
        blank=True,
        null=True
    )

    def __str__(self):
        return self.name


# ==========================
# HOSTEL
# ==========================

class Room(models.Model):

    ROOM_TYPES = (

        ("BOYS", "BOYS"),

        ("GIRLS", "GIRLS")

    )

    STATUS = (

        ("AVAILABLE", "AVAILABLE"),

        ("FULL", "FULL"),

        ("MAINTENANCE", "MAINTENANCE")

    )

    room_number = models.CharField(

        max_length=20,

        unique=True

    )

    room_type = models.CharField(

        max_length=20,

        choices=ROOM_TYPES

    )

    capacity = models.PositiveIntegerField()

    occupied = models.PositiveIntegerField(

        default=0

    )

    status = models.CharField(

        max_length=20,

        choices=STATUS,

        default="AVAILABLE"

    )

    created_at = models.DateTimeField(

        auto_now_add=True

    )

    updated_at = models.DateTimeField(

        auto_now=True

    )

    @property
    def available(self):

        return self.capacity - self.occupied

    def save(self, *args, **kwargs):

        if self.occupied >= self.capacity:

            self.status = "FULL"

        elif self.status != "MAINTENANCE":

            self.status = "AVAILABLE"

        super().save(*args, **kwargs)

    def __str__(self):

        return f"{self.room_number} ({self.room_type})"
    

class HostelAllocation(models.Model):

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE
    )

    room = models.ForeignKey(
        Room,
        on_delete=models.CASCADE
    )

    allocated_date = models.DateField()

    vacated_date = models.DateField(
        blank=True,
        null=True
    )

    STATUS = (
        ("ACTIVE", "ACTIVE"),
        ("VACATED", "VACATED")
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default="ACTIVE"
    )

    def __str__(self):
        return f"{self.student.name} → {self.room.room_number}"

# ==========================
# EVENTS
# ==========================

class Event(models.Model):

    STATUS = (
        ('UPCOMING','UPCOMING'),
        ('ONGOING','ONGOING'),
        ('COMPLETED','COMPLETED')
    )

    title = models.CharField(max_length=200)

    description = models.TextField()

    category = models.CharField(
    max_length=100)

    date = models.DateField()

    capacity = models.IntegerField()

    status = models.CharField(
        max_length=20,
        choices=STATUS
    )


class EventRegistration(models.Model):

    STATUS = (
        ("PENDING", "PENDING"),
        ("APPROVED", "APPROVED"),
        ("REJECTED", "REJECTED"),
        ("CANCELLED", "CANCELLED"),
    )

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE
    )

    event = models.ForeignKey(
        Event,
        on_delete=models.CASCADE
    )

    registered_at = models.DateTimeField(
        auto_now_add=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default="PENDING"
    )

    class Meta:

        unique_together = ("student", "event")

    def __str__(self):

        return f"{self.student.name} - {self.event.title}"

# ==========================
# ATTENDANCE
# ==========================

class Attendance(models.Model):

    STATUS = (
        ('PRESENT','PRESENT'),
        ('ABSENT','ABSENT')
    )

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE
    )

    date = models.DateField()

    status = models.CharField(
        max_length=20,
        choices=STATUS
    )


# ==========================
# LEAVE
# ==========================

class Leave(models.Model):

    STATUS = (
        ('PENDING','PENDING'),
        ('APPROVED','APPROVED'),
        ('REJECTED','REJECTED')
    )

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE
    )

    start_date = models.DateField()

    end_date = models.DateField()

    reason = models.TextField()

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default='PENDING'
    )


# ==========================
# COMPLAINT
# ==========================

class Complaint(models.Model):

    STATUS = (
        ('PENDING','PENDING'),
        ('IN_PROGRESS','IN_PROGRESS'),
        ('RESOLVED','RESOLVED')
    )

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE
    )

    title = models.CharField(max_length=200)

    description = models.TextField()

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default='PENDING'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

# ==========================
# NOTICE
# ==========================

class Notice(models.Model):

    PRIORITY = (
        ('LOW','LOW'),
        ('MEDIUM','MEDIUM'),
        ('HIGH','HIGH')
    )

    title = models.CharField(max_length=200)

    content = models.TextField()

    priority = models.CharField(
        max_length=20,
        choices=PRIORITY
    )

    expiry_date = models.DateField()

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title


# ==========================
# NOTIFICATION
# ==========================

class Notification(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    message = models.TextField()

    is_read = models.BooleanField(default=False)

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.user.username}"
    

class ActivityLog(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    action = models.CharField(
        max_length=255
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.action