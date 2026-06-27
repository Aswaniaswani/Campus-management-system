import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import Students from "./pages/Students";
import StudentCreate from "./pages/StudentCreate";
import StudentDetail from "./pages/StudentDetail";
import StudentUpdate from "./pages/StudentUpdate";
import Staff from "./pages/Staff";
import StaffCreate from "./pages/StaffCreate";
import StaffUpdate from "./pages/StaffUpdate";
import StaffDetail from "./pages/StaffDetail";
import Rooms from "./pages/Rooms";
import RoomCreate from "./pages/RoomCreate";
import RoomUpdate from "./pages/RoomUpdate";
import RoomDetail from "./pages/RoomDetail";
import HostelAllocation from "./pages/HostelAllocation";
import HostelAllocationCreate from "./pages/HostelAllocationCreate";
import HostelAllocationDetail from "./pages/HostelAllocationDetail";
import HostelAllocationUpdate from "./pages/HostelAllocationUpdate";
import Events from "./pages/Events";
import EventCreate from "./pages/EventCreate";
import EventDetail from "./pages/EventDetail";
import EventUpdate from "./pages/EventUpdate";
import EventRegistrations from "./pages/EventRegistrations";
import EventRegistrationCreate from "./pages/EventRegistrationCreate";
import EventRegistrationDetail from "./pages/EventRegistrationDetail";
import EventRegistrationUpdate from "./pages/EventRegistrationUpdate";
import Attendance from "./pages/Attendance";
import AttendanceCreate from "./pages/AttendanceCreate";
import AttendanceDetail from "./pages/AttendanceDetail";
import AttendanceUpdate from "./pages/AttendanceUpdate";
import Leaves from "./pages/Leaves";
import LeaveCreate from "./pages/LeaveCreate";
import LeaveDetail from "./pages/LeaveDetail";
import LeaveUpdate from "./pages/LeaveUpdate";
import Complaints from "./pages/Complaints";
import ComplaintCreate from "./pages/ComplaintCreate";
import ComplaintDetail from "./pages/ComplaintDetail";
import ComplaintUpdate from "./pages/ComplaintUpdate";
import Notices from "./pages/Notices";
import NoticeCreate from "./pages/NoticeCreate";
import NoticeDetail from "./pages/NoticeDetail";
import NoticeUpdate from "./pages/NoticeUpdate";
import Notifications from "./pages/Notifications";
import NotificationCreate from "./pages/NotificationCreate";
import NotificationDetail from "./pages/NotificationDetail";
import NotificationUpdate from "./pages/NotificationUpdate";
import ActivityLogs from "./pages/ActivityLogs";
import Search from "./pages/Search";
import Reports from "./pages/Reports";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/admin-dashboard" element={
        <ProtectedRoute role="ADMIN">
          <AdminDashboard />
        </ProtectedRoute>
      } />

      <Route path="/staff-dashboard" element={
        <ProtectedRoute role="STAFF">
          <StaffDashboard />
        </ProtectedRoute>
      } />

      <Route path="/student-dashboard" element={
        <ProtectedRoute role="STUDENT">
          <StudentDashboard />
        </ProtectedRoute>
      } />
     
      <Route path="/students" element={<Students />} />
      <Route path="/student-create" element={<StudentCreate/>}/>
      <Route path="/students/:id" element={<StudentDetail />}/>
      <Route path="/students/edit/:id" element={<StudentUpdate/>}/>
  
      <Route path="/staff" element={<Staff />} />
      <Route path="/staff/create" element={<StaffCreate/>}/>
      <Route path="/staff/:id" element={<StaffDetail />}/>
      <Route path="/staff/edit/:id"element={<StaffUpdate/>}/>

      <Route path="/rooms" element={<Rooms />} />
      <Route path="/rooms/create" element={<RoomCreate/>}/>
      <Route path="/rooms/edit/:id" element={<RoomUpdate/>}/>
      <Route path="/rooms/:id" element={<RoomDetail />}/>

      <Route path="/allocations" element={<HostelAllocation />} />
      <Route path="/allocations/create" element={<HostelAllocationCreate/>}/>
      <Route path="/allocations/:id" element={<HostelAllocationDetail />}/>
      <Route path="/allocations/edit/:id" element={<HostelAllocationUpdate/>}/>

      <Route path="/events" element={<Events />} />
      <Route path="/events/create" element={<EventCreate/>}/>
      <Route path="/events/:id" element={<EventDetail />}/>
      <Route path="/events/edit/:id" element={<EventUpdate/>}/>

      <Route path="/event-registrations" element={<EventRegistrations />} />
      <Route path="/event-registrations/create" element={<EventRegistrationCreate/>}/>
      <Route path="/event-registrations/:id" element={<EventRegistrationDetail/>}/>
      <Route path="/event-registrations/edit/:id" element={<EventRegistrationUpdate/>}/>

      <Route path="/attendance" element={<Attendance />} />
      <Route path="/attendance/create" element={<AttendanceCreate />}/>
      <Route path="/attendance/:id" element={<AttendanceDetail />}/>
      <Route path="/attendance/edit/:id" element={<AttendanceUpdate />}/>

      <Route path="/leaves" element={<Leaves />} />
      <Route path="/leaves/create" element={<LeaveCreate />}/>
      <Route path="/leaves/:id" element={<LeaveDetail />}/>
      <Route path="/leaves/edit/:id" element={<LeaveUpdate />}/>

      <Route path="/complaints" element={<Complaints />} />
      <Route path="/complaint/create" element={<ComplaintCreate />}/>
      <Route path="/complaint/:id" element={<ComplaintDetail />}/>
      <Route path="/complaint/edit/:id" element={<ComplaintUpdate />}/>

      <Route path="/notices" element={<Notices />} />
      <Route path="/notices/create" element={<NoticeCreate />}/>
      <Route path="/notices/:id" element={<NoticeDetail />}/>
      <Route path="/notices/edit/:id" element={<NoticeUpdate />}/>

      <Route path="/notifications" element={<Notifications />} />
      <Route path="/notifications/create" element={<NotificationCreate />}/>
      <Route path="/notifications/:id" element={<NotificationDetail />}/>
      <Route path="/notifications/edit/:id" element={<NotificationUpdate />}/>

      <Route path="/activity-logs" element={<ActivityLogs />} />
      <Route path="/search" element={<Search />} />
      <Route path="/reports" element={<Reports />}/>
    </Routes>
  );
}

export default App;