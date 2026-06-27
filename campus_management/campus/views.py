from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from django.db.models import Q
from django.db.models import Count
from .models import Student,Staff,Room,HostelAllocation,Event,EventRegistration,Attendance,Leave,Complaint,Notice,Notification,ActivityLog
from .serializers import StudentSerializer,StudentCreateSerializer,StudentUpdateSerializer,StaffSerializer,StaffCreateSerializer,StaffUpdateSerializer,RoomSerializer,HostelAllocationSerializer,EventSerializer,EventRegistrationSerializer,AttendanceSerializer,LeaveSerializer,ComplaintSerializer,NoticeSerializer,NotificationSerializer,ActivityLogSerializer
from django.contrib.auth import get_user_model
User = get_user_model()
import re
from rest_framework.parsers import MultiPartParser, FormParser
from django.db import transaction

from django.http import HttpResponse
from reportlab.platypus import (
    SimpleDocTemplate,
    Table,
    TableStyle,
    Paragraph,
    Spacer
)
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet



class RegisterView(APIView):

    def post(self, request):

        username = request.data.get("username")
        password = request.data.get("password")
        role = request.data.get("role")
        phone = request.data.get("phone")

        if role == "ADMIN":
            return Response(
                {
                    "error": "Admin registration not allowed"
                },
                status=400
            )
        
        if role not in ["STUDENT", "STAFF"]:
            return Response(
                {
                    "error": "Invalid role selected"
                },
                status=400
            )

        if len(password) < 8:
            return Response(
                {"error":"Password must contain 8 characters"},
                status=400
            )

        if not re.search(r"[A-Z]", password):
            return Response(
                {"error":"Password must contain uppercase letter"},
                status=400
            )

        if not re.search(r"[a-z]", password):
            return Response(
                {"error":"Password must contain lowercase letter"},
                status=400
            )

        if not re.search(r"[0-9]", password):
            return Response(
                {"error":"Password must contain number"},
                status=400
            )

        if User.objects.filter(
            username=username
        ).exists():

            return Response(
                {"error":"Username already exists"},
                status=400
            )

        user = User.objects.create_user(
            username=username,
            password=password,
            role=role,
            phone=phone
        )
        

        if role == "STUDENT":

            Student.objects.create(
                user=user,
                name=username,
                admission_number=f"ADM{user.id}",
                email=f"{username}@gmail.com",
                department="Not Assigned",
                semester=1
            )

        return Response({
            "message":"User Registered Successfully"
        })


class LoginView(APIView):

    def post(self, request):

        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(
            username=username,
            password=password
        )

        if user is None:

            return Response(
                {
                    "error": "Invalid Credentials"
                },
                status=401
            )

        refresh = RefreshToken.for_user(user)

        # Login Activity Log
        ActivityLog.objects.create(
            user=user,
            action="User Logged In"
        )

        return Response({

            "refresh":
            str(refresh),

            "access":
            str(refresh.access_token),

            "role":
            user.role,

            "username":
            user.username
        })

class LogoutView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        try:

            refresh_token = request.data[
                "refresh"
            ]

            token = RefreshToken(
                refresh_token
            )

            token.blacklist()

            return Response({
                "message":"Logged Out"
            })

        except Exception:

            return Response(
                {"error":"Invalid Token"},
                status=400
            )
        

class ChangePasswordView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        old_password = request.data.get(
            "old_password"
        )

        new_password = request.data.get(
            "new_password"
        )

        user = request.user

        if not user.check_password(
            old_password
        ):
            return Response(
                {"error":"Old password incorrect"},
                status=400
            )

        user.set_password(new_password)
        user.save()

        return Response({
            "message":"Password Changed Successfully"
        })
    
# STUDENT

class StudentCreate(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = StudentCreateSerializer(data=request.data)
        

        if serializer.is_valid():

            serializer.save(
                user=request.user
            )

            return Response(
                serializer.data
            )

        return Response(
            serializer.errors,
            status=400
        )


class StudentList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        students = Student.objects.all()

        serializer = StudentSerializer(
            students,
            many=True
        )

        return Response(serializer.data)

class StudentDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            student = Student.objects.get(id=pk)

        except Student.DoesNotExist:

            return Response(
                {
                    "error": "Student Not Found"
                },
                status=404
            )

        serializer = StudentSerializer(student)

        return Response(serializer.data)

class StudentUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            student = Student.objects.get(id=pk)

        except Student.DoesNotExist:

            return Response(

                {

                    "error": "Student Not Found"

                },

                status=404

            )

        serializer = StudentUpdateSerializer(

            student,

            data=request.data,

            partial=True

        )

        if serializer.is_valid():

            serializer.save()

            return Response(

                serializer.data

            )

        return Response(

            serializer.errors,

            status=400

        )

class StudentDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:
            student = Student.objects.get(id=pk)

            student.delete()

            return Response({
                "message": "Deleted Successfully"
            })

        except Student.DoesNotExist:

            return Response(
                {"error": "Student Not Found"},
                status=404
            )
        
class StudentSearch(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        name = request.GET.get("name")

        department = request.GET.get(
            "department"
        )

        admission_number = request.GET.get(
            "admission_number"
        )

        students = Student.objects.all()

        if name:

            students = students.filter(
                name__icontains=name
            )

        if department:

            students = students.filter(
                department__icontains=department
            )

        if admission_number:

            students = students.filter(
                admission_number__icontains=
                admission_number
            )

        serializer = StudentSerializer(
            students,
            many=True
        )

        return Response(serializer.data)
    
# STAFF

class StaffCreate(APIView):
    parser_classes = [MultiPartParser, FormParser]

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = StaffCreateSerializer(

            data=request.data

        )

        if serializer.is_valid():

            serializer.save()

            return Response(

                serializer.data,

                status=201

            )

        return Response(

            serializer.errors,

            status=400

        )

class StaffList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        staffs = Staff.objects.all()

        serializer = StaffSerializer(
            staffs,
            many=True
        )

        return Response(serializer.data)


class StaffDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            staff = Staff.objects.get(id=pk)

        except Staff.DoesNotExist:

            return Response(

                {

                    "error": "Staff Not Found"

                },

                status=404

            )

        serializer = StaffSerializer(staff)

        return Response(serializer.data)

class StaffUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            staff = Staff.objects.get(id=pk)

        except Staff.DoesNotExist:

            return Response(

                {

                    "error": "Staff Not Found"

                },

                status=404

            )

        serializer = StaffUpdateSerializer(

            staff,

            data=request.data,

            partial=True

        )

        if serializer.is_valid():

            serializer.save()

            return Response(

                serializer.data

            )

        return Response(

            serializer.errors,

            status=400

        )


class StaffDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:
            staff = Staff.objects.get(id=pk)

            staff.delete()

            return Response(
                {
                    "message": "Staff Deleted Successfully"
                }
            )

        except Staff.DoesNotExist:

            return Response(
                {
                    "error": "Staff Not Found"
                },
                status=404
            )
        
# ROOM

class RoomCreate(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = RoomSerializer(
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )
    

class RoomList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        rooms = Room.objects.all()

        room_type = request.GET.get(
            "room_type"
        )

        if room_type:

            rooms = rooms.filter(
                room_type__icontains=room_type
            )

        serializer = RoomSerializer(
            rooms,
            many=True
        )

        return Response(
            serializer.data
        )


class RoomDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            room = Room.objects.get(id=pk)

            serializer = RoomSerializer(room)

            return Response(serializer.data)

        except Room.DoesNotExist:

            return Response(
                {
                    "error": "Room Not Found"
                },
                status=404
            )


class RoomUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            room = Room.objects.get(id=pk)

            serializer = RoomSerializer(
                room,
                data=request.data
            )

            if serializer.is_valid():

                serializer.save()

                return Response(serializer.data)

            return Response(
                serializer.errors,
                status=400
            )

        except Room.DoesNotExist:

            return Response(
                {
                    "error": "Room Not Found"
                },
                status=404
            )


class RoomDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            room = Room.objects.get(id=pk)

            room.delete()

            return Response(
                {
                    "message": "Room Deleted Successfully"
                }
            )

        except Room.DoesNotExist:

            return Response(
                {
                    "error": "Room Not Found"
                },
                status=404
            )

# HOSTEL ALLOCATION

class HostelAllocationCreate(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        student_id = request.data.get("student")

        room_id = request.data.get("room")

        # Student already allocated?

        if HostelAllocation.objects.filter(

            student_id=student_id,

            status="ACTIVE"

        ).exists():

            return Response(

                {

                    "error": "Student already has an active hostel allocation."

                },

                status=400

            )

        try:

            room = Room.objects.get(id=room_id)

        except Room.DoesNotExist:

            return Response(

                {

                    "error": "Room not found."

                },

                status=404

            )

        # Room full?

        if room.occupied >= room.capacity:

            return Response(

                {

                    "error": "Room is already full."

                },

                status=400

            )

        serializer = HostelAllocationSerializer(

            data=request.data

        )

        if serializer.is_valid():

            allocation = serializer.save()

            room.occupied += 1

            room.save()

            return Response(

                HostelAllocationSerializer(

                    allocation

                ).data

            )

        return Response(

            serializer.errors,

            status=400

        )

class HostelAllocationList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        allocations = HostelAllocation.objects.all()

        serializer = HostelAllocationSerializer(
            allocations,
            many=True
        )

        return Response(serializer.data)


class HostelAllocationDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            allocation = HostelAllocation.objects.get(id=pk)

            serializer = HostelAllocationSerializer(
                allocation
            )

            return Response(serializer.data)

        except HostelAllocation.DoesNotExist:

            return Response(
                {
                    "error": "Allocation Not Found"
                },
                status=404
            )


class HostelAllocationUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            allocation = HostelAllocation.objects.get(id=pk)

        except HostelAllocation.DoesNotExist:

            return Response(

                {

                    "error": "Allocation not found."

                },

                status=404

            )

        old_status = allocation.status

        room = allocation.room

        serializer = HostelAllocationSerializer(

            allocation,

            data=request.data

        )

        if serializer.is_valid():

            allocation = serializer.save()

            if old_status == "ACTIVE" and allocation.status == "VACATED":

                if room.occupied > 0:

                    room.occupied -= 1

                    room.save()

            elif old_status == "VACATED" and allocation.status == "ACTIVE":

                if room.occupied >= room.capacity:

                    return Response(

                        {

                            "error": "Room is full."

                        },

                        status=400

                    )

                room.occupied += 1

                room.save()

            return Response(serializer.data)

        return Response(

            serializer.errors,

            status=400

        )


class HostelAllocationDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            allocation = HostelAllocation.objects.get(id=pk)

        except HostelAllocation.DoesNotExist:

            return Response(

                {

                    "error": "Allocation not found."

                },

                status=404

            )

        room = allocation.room

        if room.occupied > 0:

            room.occupied -= 1

            room.save()

        allocation.delete()

        return Response(

            {

                "message": "Allocation Deleted Successfully"

            }

        )
        
# EVENT

class EventCreate(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = EventSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class EventList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        events = Event.objects.all()

        category = request.GET.get(
            "category"
        )

        if category:

            events = events.filter(
                category__icontains=category
            )

        serializer = EventSerializer(
            events,
            many=True
        )

        return Response(
            serializer.data
        )


class EventDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            event = Event.objects.get(id=pk)

            serializer = EventSerializer(event)

            return Response(serializer.data)

        except Event.DoesNotExist:

            return Response(
                {
                    "error": "Event Not Found"
                },
                status=404
            )


class EventUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            event = Event.objects.get(id=pk)

            serializer = EventSerializer(
                event,
                data=request.data
            )

            if serializer.is_valid():

                serializer.save()

                return Response(serializer.data)

            return Response(
                serializer.errors,
                status=400
            )

        except Event.DoesNotExist:

            return Response(
                {
                    "error": "Event Not Found"
                },
                status=404
            )


class EventDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            event = Event.objects.get(id=pk)

            event.delete()

            return Response(
                {
                    "message": "Event Deleted Successfully"
                }
            )

        except Event.DoesNotExist:

            return Response(
                {
                    "error": "Event Not Found"
                },
                status=404
            )
        
# EVENT REGISTRATION

class EventRegistrationCreate(APIView):

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):

        student_id = request.data.get("student")

        event_id = request.data.get("event")

        # Already registered?

        if EventRegistration.objects.filter(

            student_id=student_id,

            event_id=event_id

        ).exists():

            return Response(

                {

                    "error": "Student already registered for this event."

                },

                status=400

            )

        try:

            event = Event.objects.get(id=event_id)

        except Event.DoesNotExist:

            return Response(

                {

                    "error": "Event not found."

                },

                status=404

            )

        # Event status

        if event.status != "UPCOMING":

            return Response(

                {

                    "error": "Registration is closed."

                },

                status=400

            )

        # Capacity

        approved = EventRegistration.objects.filter(

            event=event,

            status="APPROVED"

        ).count()

        if approved >= event.capacity:

            return Response(

                {

                    "error": "Event is Full."

                },

                status=400

            )

        serializer = EventRegistrationSerializer(

            data=request.data

        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(

            serializer.errors,

            status=400

        )


class EventRegistrationList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        registrations = EventRegistration.objects.all()

        serializer = EventRegistrationSerializer(
            registrations,
            many=True
        )

        return Response(serializer.data)


class EventRegistrationDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            registration = EventRegistration.objects.get(id=pk)

            serializer = EventRegistrationSerializer(
                registration
            )

            return Response(serializer.data)

        except EventRegistration.DoesNotExist:

            return Response(
                {
                    "error": "Registration Not Found"
                },
                status=404
            )

class EventRegistrationDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            registration = EventRegistration.objects.get(id=pk)

        except EventRegistration.DoesNotExist:

            return Response(

                {

                    "error": "Registration Not Found"

                },

                status=404

            )

        registration.delete()

        return Response(

            {

                "message": "Registration Deleted Successfully"

            }

        )

class EventRegistrationUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            registration = EventRegistration.objects.get(id=pk)

        except EventRegistration.DoesNotExist:

            return Response(

                {

                    "error": "Registration Not Found"

                },

                status=404

            )

        # Student cannot modify after event starts

        if request.user.role == "STUDENT":

            if registration.event.status != "UPCOMING":

                return Response(

                    {

                        "error": "Event has already started."

                    },

                    status=400

                )

        # Capacity check when approving

        new_status = request.data.get("status")

        if (

            registration.status != "APPROVED"

            and

            new_status == "APPROVED"

        ):

            approved = EventRegistration.objects.filter(

                event=registration.event,

                status="APPROVED"

            ).count()

            if approved >= registration.event.capacity:

                return Response(

                    {

                        "error": "Event Capacity Reached."

                    },

                    status=400

                )

        serializer = EventRegistrationSerializer(

            registration,

            data=request.data

        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(

            serializer.errors,

            status=400

        )
        
        
 # ATTENDENCE

from datetime import date, datetime

class AttendanceCreate(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        attendance_date = request.data.get("date")

        try:

            attendance_date = datetime.strptime(
                attendance_date,
                "%Y-%m-%d"
            ).date()

        except ValueError:

            return Response(
                {
                    "error": "Invalid date format. Use YYYY-MM-DD"
                },
                status=400
            )

        # Attendance Date Validation

        if attendance_date > date.today():

            return Response(
                {
                    "error": "Future date not allowed"
                },
                status=400
            )

        serializer = AttendanceSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class AttendanceList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        attendance = Attendance.objects.all()

        serializer = AttendanceSerializer(
            attendance,
            many=True
        )

        return Response(serializer.data)


class AttendanceDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            attendance = Attendance.objects.get(id=pk)

            serializer = AttendanceSerializer(
                attendance
            )

            return Response(serializer.data)

        except Attendance.DoesNotExist:

            return Response(
                {
                    "error": "Attendance Record Not Found"
                },
                status=404
            )


class AttendanceUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            attendance = Attendance.objects.get(id=pk)

        except Attendance.DoesNotExist:

            return Response(
                {
                    "error": "Attendance Record Not Found"
                },
                status=404
            )

        attendance_date = request.data.get("date")

        try:

            attendance_date = datetime.strptime(
                attendance_date,
                "%Y-%m-%d"
            ).date()

        except ValueError:

            return Response(
                {
                    "error": "Invalid date format. Use YYYY-MM-DD"
                },
                status=400
            )

        if attendance_date > date.today():

            return Response(
                {
                    "error": "Future date not allowed"
                },
                status=400
            )

        serializer = AttendanceSerializer(
            attendance,
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class AttendanceDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            attendance = Attendance.objects.get(id=pk)

            attendance.delete()

            return Response(
                {
                    "message": "Attendance Deleted Successfully"
                }
            )

        except Attendance.DoesNotExist:

            return Response(
                {
                    "error": "Attendance Record Not Found"
                },
                status=404
            )
        
# LEAVE

class LeaveCreate(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = LeaveSerializer(
            data=request.data
        )

        if serializer.is_valid():

            start_date = serializer.validated_data['start_date']
            end_date = serializer.validated_data['end_date']

            if start_date > end_date:

                return Response(
                    {
                        "error": "End date must be greater than start date"
                    },
                    status=400
                )

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class LeaveList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        leaves = Leave.objects.all()

        serializer = LeaveSerializer(
            leaves,
            many=True
        )

        return Response(serializer.data)


class LeaveDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            leave = Leave.objects.get(id=pk)

            serializer = LeaveSerializer(
                leave
            )

            return Response(serializer.data)

        except Leave.DoesNotExist:

            return Response(
                {
                    "error": "Leave Not Found"
                },
                status=404
            )


class LeaveUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            leave = Leave.objects.get(id=pk)

        except Leave.DoesNotExist:

            return Response(
                {
                    "error": "Leave Not Found"
                },
                status=404
            )

        serializer = LeaveSerializer(
            leave,
            data=request.data
        )

        if serializer.is_valid():

            start_date = serializer.validated_data['start_date']
            end_date = serializer.validated_data['end_date']

            if start_date > end_date:

                return Response(
                    {
                        "error": "End date must be greater than start date"
                    },
                    status=400
                )

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class LeaveDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            leave = Leave.objects.get(id=pk)

            leave.delete()

            return Response(
                {
                    "message": "Leave Deleted Successfully"
                }
            )

        except Leave.DoesNotExist:

            return Response(
                {
                    "error": "Leave Not Found"
                },
                status=404
            )


class LeaveApprove(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            leave = Leave.objects.get(id=pk)

            leave.status = "APPROVED"
            leave.save()

            Notification.objects.create(
                user=request.user,
                message=f"Leave ID {leave.id} approved successfully"
            )

            ActivityLog.objects.create(
                user=request.user,
                action=f"Approved Leave ID {pk}"
            )

            serializer = LeaveSerializer(leave)

            return Response({
                "message": "Leave Approved Successfully",
                "data": serializer.data
            })

        except Leave.DoesNotExist:

            return Response(
                {"error": "Leave Not Found"},
                status=404
            )


class LeaveReject(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            leave = Leave.objects.get(id=pk)

            leave.status = "REJECTED"
            leave.save()

            serializer = LeaveSerializer(leave)

            return Response(
                {
                    "message": "Leave Rejected Successfully",
                    "data": serializer.data
                }
            )

        except Leave.DoesNotExist:

            return Response(
                {
                    "error": "Leave Not Found"
                },
                status=404
            )
        
# COMPLAINT

class ComplaintCreate(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        description = request.data.get(
            "description",
            ""
        ).strip()

        if not description:

            return Response(
                {
                    "error":
                    "Description Required"
                },
                status=400
            )

        serializer = ComplaintSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class ComplaintList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        complaints = Complaint.objects.all()

        status = request.GET.get(
            "status"
        )

        if status:

            complaints = complaints.filter(
                status=status
            )

        serializer = ComplaintSerializer(
            complaints,
            many=True
        )

        return Response(
            serializer.data
        )


class ComplaintDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            complaint = Complaint.objects.get(id=pk)

            serializer = ComplaintSerializer(
                complaint
            )

            return Response(serializer.data)

        except Complaint.DoesNotExist:

            return Response(
                {
                    "error": "Complaint Not Found"
                },
                status=404
            )


class ComplaintUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            complaint = Complaint.objects.get(id=pk)

        except Complaint.DoesNotExist:

            return Response(
                {
                    "error": "Complaint Not Found"
                },
                status=404
            )

        description = request.data.get(
            "description",
            ""
        ).strip()

        if not description:

            return Response(
                {
                    "error":
                    "Description Required"
                },
                status=400
            )

        serializer = ComplaintSerializer(
            complaint,
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class ComplaintDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            complaint = Complaint.objects.get(id=pk)

            complaint.delete()

            return Response(
                {
                    "message": "Complaint Deleted Successfully"
                }
            )

        except Complaint.DoesNotExist:

            return Response(
                {
                    "error": "Complaint Not Found"
                },
                status=404
            )


class ComplaintResolve(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            complaint = Complaint.objects.get(id=pk)

            complaint.status = "RESOLVED"
            complaint.save()

            Notification.objects.create(
                user=request.user,
                message=f"Complaint '{complaint.title}' resolved"
            )

            ActivityLog.objects.create(
                user=request.user,
                action=f"Resolved Complaint ID {pk}"
            )

            serializer = ComplaintSerializer(
                complaint
            )

            return Response({
                "message":
                "Complaint Resolved Successfully",
                "data":
                serializer.data
            })

        except Complaint.DoesNotExist:

            return Response(
                {
                    "error":
                    "Complaint Not Found"
                },
                status=404
            )
        
# NOTICE

from datetime import date, datetime

class NoticeCreate(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        try:

            expiry_date = datetime.strptime(
                request.data.get("expiry_date"),
                "%Y-%m-%d"
            ).date()

        except ValueError:

            return Response(
                {
                    "error": "Invalid date format. Use YYYY-MM-DD"
                },
                status=400
            )

        if expiry_date < date.today():

            return Response(
                {
                    "error": "Expiry date must be future date"
                },
                status=400
            )

        serializer = NoticeSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            Notification.objects.create(
                user=request.user,
                message=f"New notice published: {request.data.get('title')}"
            )

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class NoticeList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        notices = Notice.objects.all().order_by('-id')

        serializer = NoticeSerializer(
            notices,
            many=True
        )

        return Response(serializer.data)


class NoticeDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            notice = Notice.objects.get(id=pk)

            serializer = NoticeSerializer(
                notice
            )

            return Response(serializer.data)

        except Notice.DoesNotExist:

            return Response(
                {
                    "error": "Notice Not Found"
                },
                status=404
            )


from datetime import date, datetime

class NoticeUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            notice = Notice.objects.get(id=pk)

        except Notice.DoesNotExist:

            return Response(
                {
                    "error": "Notice Not Found"
                },
                status=404
            )

        try:

            expiry_date = datetime.strptime(
                request.data.get("expiry_date"),
                "%Y-%m-%d"
            ).date()

        except ValueError:

            return Response(
                {
                    "error": "Invalid date format. Use YYYY-MM-DD"
                },
                status=400
            )

        # Notice Expiry Validation

        if expiry_date < date.today():

            return Response(
                {
                    "error": "Expiry date must be future date"
                },
                status=400
            )

        serializer = NoticeSerializer(
            notice,
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class NoticeDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            notice = Notice.objects.get(id=pk)

            notice.delete()

            return Response(
                {
                    "message": "Notice Deleted Successfully"
                }
            )

        except Notice.DoesNotExist:

            return Response(
                {
                    "error": "Notice Not Found"
                },
                status=404
            )       

             
# NOTIFICATIONS

class NotificationCreate(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = NotificationSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class NotificationList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        notifications = Notification.objects.all().order_by(
            '-created_at'
        )

        serializer = NotificationSerializer(
            notifications,
            many=True
        )

        return Response(serializer.data)


class NotificationDetail(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            notification = Notification.objects.get(id=pk)

            serializer = NotificationSerializer(
                notification
            )

            return Response(serializer.data)

        except Notification.DoesNotExist:

            return Response(
                {
                    "error": "Notification Not Found"
                },
                status=404
            )


class NotificationUpdate(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            notification = Notification.objects.get(id=pk)

        except Notification.DoesNotExist:

            return Response(
                {
                    "error": "Notification Not Found"
                },
                status=404
            )

        serializer = NotificationSerializer(
            notification,
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


class NotificationDelete(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            notification = Notification.objects.get(id=pk)

            notification.delete()

            return Response(
                {
                    "message": "Notification Deleted Successfully"
                }
            )

        except Notification.DoesNotExist:

            return Response(
                {
                    "error": "Notification Not Found"
                },
                status=404
            )
        
class NotificationMarkRead(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:

            notification = Notification.objects.get(
                id=pk
            )

            notification.is_read = True
            notification.save()

            return Response({
                "message": "Notification marked as read"
            })

        except Notification.DoesNotExist:

            return Response(
                {
                    "error": "Notification Not Found"
                },
                status=404
            )

#  DASHBOARD

class AdminDashboard(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "ADMIN":
            return Response(
                {"error": "Permission Denied"},
                status=403
            )

        data = {

            "students": Student.objects.count(),

            "staff": Staff.objects.count(),

            "rooms": Room.objects.count(),

            "events": Event.objects.count(),

            "complaints": Complaint.objects.filter(
                status="PENDING"
            ).count(),

            "leaves": Leave.objects.filter(
                status="PENDING"
            ).count(),

            "activities": ActivityLogSerializer(
                ActivityLog.objects.order_by("-created_at")[:5],
                many=True
            ).data

        }

        return Response(data)
    
class StaffDashboard(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "STAFF":

            return Response(
                {"error": "Permission Denied"},
                status=403
            )

        data = {

            "students": Student.objects.count(),

            "attendance": Attendance.objects.count(),

            "pending_leaves": Leave.objects.filter(
                status="PENDING"
            ).count(),

            "pending_complaints": Complaint.objects.filter(
                status="PENDING"
            ).count(),

            "events": Event.objects.filter(
                status="UPCOMING"
            ).count()

        }

        return Response(data)
    
class StudentDashboard(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "STUDENT":

            return Response(
                {"error": "Permission Denied"},
                status=403
            )

        try:

            student = Student.objects.get(
                user=request.user
            )

        except Student.DoesNotExist:

            return Response(
                {
                    "error": "Student Profile Not Found"
                },
                status=404
            )

        attendance_total = Attendance.objects.filter(
            student=student
        ).count()

        attendance_present = Attendance.objects.filter(
            student=student,
            status="PRESENT"
        ).count()

        attendance_percentage = 0

        if attendance_total > 0:

            attendance_percentage = round(

                (attendance_present / attendance_total) * 100,

                2

            )

        room = HostelAllocation.objects.filter(
            student=student
        ).first()

        data = {

            "name": student.name,

            "department": student.department,

            "semester": student.semester,

            "attendance": attendance_percentage,

            "room": room.room.room_number if room else "Not Allocated",

            "leave_count": Leave.objects.filter(
                student=student
            ).count(),

            "complaint_count": Complaint.objects.filter(
                student=student
            ).count(),

            "events": Event.objects.filter(
                status="UPCOMING"
            ).count(),

            "notices": Notice.objects.count()

        }

        return Response(data)
    
# GLOBAL SEARCH

class GlobalSearch(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        query = request.GET.get("q")

        if not query:

            return Response(
                {
                    "error": "Search query required"
                },
                status=400
            )

        # students = Student.objects.filter(
        #     name__icontains=query
        # )

        # staff = Staff.objects.filter(
        #     name__icontains=query
        # )

        # events = Event.objects.filter(
        #     title__icontains=query
        # )

        # complaints = Complaint.objects.filter(
        #     title__icontains=query
        # )

        # notices = Notice.objects.filter(
        #     title__icontains=query
        # )

        students = Student.objects.filter(
            Q(name__icontains=query) |
            Q(admission_number__icontains=query) |
            Q(department__icontains=query)
        )

        staff = Staff.objects.filter(
            Q(name__icontains=query) |
            Q(department__icontains=query)
        )

        events = Event.objects.filter(
            Q(title__icontains=query) |
            Q(description__icontains=query)
        )

        complaints = Complaint.objects.filter(
            Q(title__icontains=query) |
            Q(description__icontains=query)
        )

        notices = Notice.objects.filter(
            Q(title__icontains=query) |
            Q(content__icontains=query)
        )

        return Response({

            "students":
            StudentSerializer(
                students,
                many=True
            ).data,

            "staff":
            StaffSerializer(
                staff,
                many=True
            ).data,

            "events":
            EventSerializer(
                events,
                many=True
            ).data,

            "complaints":
            ComplaintSerializer(
                complaints,
                many=True
            ).data,

            "notices":
            NoticeSerializer(
                notices,
                many=True
            ).data

        })
    

class ActivityLogList(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        logs = ActivityLog.objects.all().order_by(
            '-created_at'
        )

        serializer = ActivityLogSerializer(
            logs,
            many=True
        )

        return Response(serializer.data)
    

# PDF

class StudentReportPDF(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        response = HttpResponse(
            content_type='application/pdf'
        )

        response[
            'Content-Disposition'
        ] = 'attachment; filename="students_report.pdf"'

        doc = SimpleDocTemplate(response)

        elements = []

        styles = getSampleStyleSheet()

        elements.append(
            Paragraph(
                "Student Report",
                styles['Title']
            )
        )

        elements.append(
            Spacer(1, 12)
        )

        data = [[
            "ID",
            "Name",
            "Admission No",
            "Department",
            "Semester"
        ]]

        students = Student.objects.all()

        for student in students:

            data.append([
                student.id,
                student.name,
                student.admission_number,
                student.department,
                student.semester
            ])

        table = Table(data)

        table.setStyle(
            TableStyle([
                ('GRID',(0,0),(-1,-1),1,colors.black)
            ])
        )

        elements.append(table)

        doc.build(elements)

        return response
    
class AttendanceReportPDF(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        response = HttpResponse(
            content_type='application/pdf'
        )

        response[
            'Content-Disposition'
        ] = 'attachment; filename="attendance_report.pdf"'

        doc = SimpleDocTemplate(response)

        elements = []

        styles = getSampleStyleSheet()

        elements.append(
            Paragraph(
                "Attendance Report",
                styles['Title']
            )
        )

        attendance = Attendance.objects.all()

        data = [[
            "Student",
            "Date",
            "Status"
        ]]

        for a in attendance:

            data.append([
                a.student.name,
                str(a.date),
                a.status
            ])

        table = Table(data)

        table.setStyle(
            TableStyle([
                ('GRID',(0,0),(-1,-1),1,colors.black)
            ])
        )

        elements.append(table)

        doc.build(elements)

        return response
    
class HostelReportPDF(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        response = HttpResponse(
            content_type='application/pdf'
        )

        response[
            'Content-Disposition'
        ] = 'attachment; filename="hostel_report.pdf"'

        doc = SimpleDocTemplate(response)

        elements = []

        styles = getSampleStyleSheet()

        elements.append(
            Paragraph(
                "Hostel Occupancy Report",
                styles['Title']
            )
        )

        rooms = Room.objects.all()

        data = [[
            "Room No",
            "Type",
            "Capacity",
            "Occupied"
        ]]

        for room in rooms:

            data.append([
                room.room_number,
                room.room_type,
                room.capacity,
                room.occupied
            ])

        table = Table(data)

        table.setStyle(
            TableStyle([
                ('GRID',(0,0),(-1,-1),1,colors.black)
            ])
        )

        elements.append(table)

        doc.build(elements)

        return response
    
from openpyxl import Workbook

class EventRegistrationExcel(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        workbook = Workbook()

        sheet = workbook.active

        sheet.title = "Event Registrations"

        sheet.append([
            "Student",
            "Event"
        ])

        registrations = EventRegistration.objects.all()

        for reg in registrations:

            sheet.append([
                reg.student.name,
                reg.event.title
            ])

        response = HttpResponse(
            content_type=
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        )

        response[
            'Content-Disposition'
        ] = 'attachment; filename="event_registration.xlsx"'

        workbook.save(response)

        return response
    
class LeaveReportExcel(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        workbook = Workbook()

        sheet = workbook.active

        sheet.title = "Leave Report"

        sheet.append([
            "Student",
            "Start Date",
            "End Date",
            "Status"
        ])

        leaves = Leave.objects.all()

        for leave in leaves:

            sheet.append([
                leave.student.name,
                str(leave.start_date),
                str(leave.end_date),
                leave.status
            ])

        response = HttpResponse(
            content_type=
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        )

        response[
            'Content-Disposition'
        ] = 'attachment; filename="leave_report.xlsx"'

        workbook.save(response)

        return response
    
