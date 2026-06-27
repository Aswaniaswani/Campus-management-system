from django.urls import path
from .views import *
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView
)

urlpatterns = [

    path('register/',RegisterView.as_view()),
    path('login/',LoginView.as_view()),
    path('refresh/',TokenRefreshView.as_view()),
    path('change-password/',ChangePasswordView.as_view()),

# STUDENT APIs
   
    path('students/create/',StudentCreate.as_view(),name='student-create'),
    path('students/',StudentList.as_view(),name='student-list'),
    path('students/<int:pk>/',StudentDetail.as_view(),name='student-detail'),
    path('students/update/<int:pk>/',StudentUpdate.as_view(),name='student-update'),
    path('students/delete/<int:pk>/',StudentDelete.as_view(),name='student-delete'),
    path('student-search/',StudentSearch.as_view()),

# Staff APIs

    path('staff/create/',StaffCreate.as_view()),
    path('staff/',StaffList.as_view()),
    path('staff/<int:pk>/',StaffDetail.as_view()),
    path('staff/update/<int:pk>/',StaffUpdate.as_view()),
    path('staff/delete/<int:pk>/',StaffDelete.as_view()),

# Room APIs

    path('room/create/',RoomCreate.as_view()),
    path('rooms/',RoomList.as_view()),
    path('room/<int:pk>/',RoomDetail.as_view()),
    path('room/update/<int:pk>/',RoomUpdate.as_view()),
    path('room/delete/<int:pk>/',RoomDelete.as_view()),

# Hostel Allocation APIs

    path('allocations/create/',HostelAllocationCreate.as_view()),
    path('allocations/',HostelAllocationList.as_view()),
    path('allocations/<int:pk>/',HostelAllocationDetail.as_view()),
    path('allocations/update/<int:pk>/',HostelAllocationUpdate.as_view()),
    path('allocations/delete/<int:pk>/',HostelAllocationDelete.as_view()),

# Event APIs

    path('event/create/',EventCreate.as_view()),
    path('event/',EventList.as_view()),
    path('event/<int:pk>/',EventDetail.as_view()),
    path('event/update/<int:pk>/',EventUpdate.as_view()),
    path('event/delete/<int:pk>/',EventDelete.as_view()),

# Event Registration APIs

    path('event-registration/create/',EventRegistrationCreate.as_view()),
    path('event-registration/',EventRegistrationList.as_view()),
    path('event-registration/<int:pk>/', EventRegistrationDetail.as_view()),
    path('event-registration/delete/<int:pk>/',EventRegistrationDelete.as_view()),

# Attendance APIs

    path('attendance/create/',AttendanceCreate.as_view()),
    path('attendance/',AttendanceList.as_view()),
    path('attendance/<int:pk>/',AttendanceDetail.as_view()),
    path('attendance/update/<int:pk>/',AttendanceUpdate.as_view()),
    path('attendance/delete/<int:pk>/',AttendanceDelete.as_view()),

# Leave APIs

    path('leave/create/',LeaveCreate.as_view()),
    path('leave/',LeaveList.as_view()),
    path('leave/<int:pk>/',LeaveDetail.as_view()),
    path('leave/update/<int:pk>/',LeaveUpdate.as_view()),
    path('leave/delete/<int:pk>/',LeaveDelete.as_view()),
    path('leave/approve/<int:pk>/',LeaveApprove.as_view()),
    path('leave/reject/<int:pk>/',LeaveReject.as_view()),

# Complaint APIs

    path('complaint/create/',ComplaintCreate.as_view()),
    path('complaint/',ComplaintList.as_view()),
    path('complaint/<int:pk>/',ComplaintDetail.as_view()),
    path('complaint/update/<int:pk>/',ComplaintUpdate.as_view()),
    path('complaint/delete/<int:pk>/', ComplaintDelete.as_view()),
    path('complaint/resolve/<int:pk>/',ComplaintResolve.as_view()),

# Notice APIs

    path('notice/create/',NoticeCreate.as_view()),
    path('notice/',NoticeList.as_view()),
    path('notice/<int:pk>/',NoticeDetail.as_view()),
    path('notice/update/<int:pk>/', NoticeUpdate.as_view()),
    path('notice/delete/<int:pk>/',NoticeDelete.as_view()),

# Notification APIs

    path('notification/create/',NotificationCreate.as_view()),
    path('notification/',NotificationList.as_view()),
    path('notification/<int:pk>/', NotificationDetail.as_view()),
    path('notification/update/<int:pk>/',NotificationUpdate.as_view()),
    path('notification/delete/<int:pk>/',NotificationDelete.as_view()),  
    path('notification/read/<int:pk>/',NotificationMarkRead.as_view()),

# Dashboard API

    path("admin-dashboard/",AdminDashboard.as_view()),
    path("staff-dashboard/",StaffDashboard.as_view()),
    path("student-dashboard/",StudentDashboard.as_view()),

# Global search API

    path('search/',GlobalSearch.as_view()),

    path('activity-logs/',ActivityLogList.as_view()),

# PDF API

    path('reports/students/pdf/',StudentReportPDF.as_view()),
    path('reports/attendance/pdf/',AttendanceReportPDF.as_view()),
    path('reports/hostel/pdf/',HostelReportPDF.as_view()),
    path('reports/event-registration/excel/',EventRegistrationExcel.as_view()),
    path('reports/leave/excel/',LeaveReportExcel.as_view()),

]
