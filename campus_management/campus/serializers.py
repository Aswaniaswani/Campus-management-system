from rest_framework import serializers
from .models import *
from django.contrib.auth import get_user_model


from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Student

User = get_user_model()


class StudentSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source="user.username",
        read_only=True
    )

    class Meta:

        model = Student

        fields = [

            "id",

            "username",

            "name",

            "admission_number",

            "email",

            "department",

            "semester",

            "status",

            "photo"

        ]


class StudentCreateSerializer(serializers.ModelSerializer):

    username = serializers.CharField(write_only=True)

    password = serializers.CharField(write_only=True)

    class Meta:

        model = Student

        fields = [

            "username",
            "password",

            "name",
            "admission_number",
            "email",
            "department",
            "semester",
            "status",
            "photo"

        ]

    def create(self, validated_data):

        username = validated_data.pop("username")

        password = validated_data.pop("password")

        user = User.objects.create_user(

            username=username,

            password=password,

            role="STUDENT"

        )

        student = Student.objects.create(

            user=user,

            **validated_data

        )

        return student
    
class StudentUpdateSerializer(serializers.ModelSerializer):

    username = serializers.CharField(write_only=True)

    password = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True
    )

    class Meta:

        model = Student

        fields = [

            "username",
            "password",

            "name",
            "admission_number",
            "email",
            "department",
            "semester",
            "status",
            "photo"

        ]

    def update(self, instance, validated_data):

        username = validated_data.pop("username")

        password = validated_data.pop("password", "")

        user = instance.user

        user.username = username

        if password:

            user.set_password(password)

        user.save()

        for attr, value in validated_data.items():

            setattr(instance, attr, value)

        instance.save()

        return instance

class StaffSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source="user.username",
        read_only=True
    )

    class Meta:

        model = Staff

        fields = [

            "id",

            "username",

            "phone",

            "status",

            "photo"

        ]


class StaffCreateSerializer(serializers.ModelSerializer):

    username = serializers.CharField(write_only=True)

    password = serializers.CharField(write_only=True)

    class Meta:

        model = Staff

        fields = [

            "username",

            "password",

            "phone",

            "status",

            "photo"

        ]

    def create(self, validated_data):

        username = validated_data.pop("username")

        password = validated_data.pop("password")

        user = User.objects.create_user(

            username=username,

            password=password,

            role="STAFF"

        )

        staff = Staff.objects.create(

            user=user,

            **validated_data

        )

        return staff
    
class StaffUpdateSerializer(serializers.ModelSerializer):

    username = serializers.CharField(write_only=True)

    password = serializers.CharField(

        write_only=True,

        required=False,

        allow_blank=True

    )

    class Meta:

        model = Staff

        fields = [

            "username",

            "password",

            "phone",

            "status",

            "photo"

        ]

    def update(self, instance, validated_data):

        username = validated_data.pop("username")

        password = validated_data.pop("password", "")

        user = instance.user

        user.username = username

        if password:

            user.set_password(password)

        user.save()

        for attr, value in validated_data.items():

            setattr(instance, attr, value)

        instance.save()

        return instance

class RoomSerializer(serializers.ModelSerializer):
    available = serializers.ReadOnlyField()
    class Meta:
        model = Room
        fields = '__all__'

class HostelAllocationSerializer(serializers.ModelSerializer):

    student_name = serializers.CharField(
        source="student.name",
        read_only=True
    )

    room_number = serializers.CharField(
        source="room.room_number",
        read_only=True
    )

    class Meta:

        model = HostelAllocation

        fields = "__all__"

class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = '__all__'

class EventRegistrationSerializer(serializers.ModelSerializer):

    student_name = serializers.CharField(
        source="student.name",
        read_only=True
    )

    event_title = serializers.CharField(
        source="event.title",
        read_only=True
    )

    class Meta:

        model = EventRegistration

        fields = "__all__"

class AttendanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Attendance
        fields = '__all__'

class LeaveSerializer(serializers.ModelSerializer):
    class Meta:
        model = Leave
        fields = '__all__'

class ComplaintSerializer(serializers.ModelSerializer):
    class Meta:
        model = Complaint
        fields = '__all__'

class NoticeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notice
        fields = '__all__'

class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = '__all__'

class ActivityLogSerializer(serializers.ModelSerializer):
    user = serializers.CharField(source="user.username")
    class Meta:

        model = ActivityLog

        fields = "__all__"