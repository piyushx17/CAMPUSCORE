import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Public
import Landing            from './pages/Landing'
import Login              from './pages/Login'

// Student
import StudentDashboard   from './pages/student/Dashboard'
import StudentProfile     from './pages/student/Profile'
import SectionSelect      from './pages/student/SectionSelect'
import SwapPortal         from './pages/student/SwapPortal'
import StudentAttendance  from './pages/student/Attendance'
import RoomsIndex         from './pages/student/rooms/RoomsIndex'
import SubjectRoom        from './pages/student/rooms/SubjectRoom'
import Messages           from './pages/student/Messages'
import Calendar           from './pages/student/Calendar'

// Faculty
import FacultyDashboard   from './pages/faculty/Dashboard'
import MySections         from './pages/faculty/MySections'
import FacultyAttendance  from './pages/faculty/Attendance'
import FacultyAssignments from './pages/faculty/Assignments'
import FacultyProfile     from './pages/faculty/Profile'
import FacultyMessages    from './pages/faculty/Messages'

// Admin
import AdminDashboard     from './pages/admin/Dashboard'
import AdminSections      from './pages/admin/Sections'
import AdminStudents      from './pages/admin/Students'
import AdminFaculty       from './pages/admin/Faculty'
import AdminReports       from './pages/admin/Reports'
import AdminBroadcast     from './pages/admin/Broadcast'
import AdminMessages      from './pages/admin/Messages'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Public ── */}
        <Route path="/"      element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* ── Student ── */}
        <Route path="/dashboard/student"              element={<StudentDashboard />} />
        <Route path="/dashboard/student/profile"      element={<StudentProfile />} />
        <Route path="/dashboard/student/sections"     element={<SectionSelect />} />
        <Route path="/dashboard/student/swap"         element={<SwapPortal />} />
        <Route path="/dashboard/student/attendance"   element={<StudentAttendance />} />
        <Route path="/dashboard/student/rooms"        element={<RoomsIndex />} />
        <Route path="/dashboard/student/rooms/:id"    element={<SubjectRoom />} />
        <Route path="/dashboard/student/messages"     element={<Messages />} />
        <Route path="/dashboard/student/calendar"     element={<Calendar />} />

        {/* ── Faculty ── */}
        <Route path="/dashboard/faculty"              element={<FacultyDashboard />} />
        <Route path="/dashboard/faculty/sections"     element={<MySections />} />
        <Route path="/dashboard/faculty/attendance"   element={<FacultyAttendance />} />
        <Route path="/dashboard/faculty/assignments"  element={<FacultyAssignments />} />
        <Route path="/dashboard/faculty/profile"      element={<FacultyProfile />} />
        <Route path="/dashboard/faculty/messages"     element={<FacultyMessages />} />

        {/* ── Admin ── */}
        <Route path="/dashboard/admin"                element={<AdminDashboard />} />
        <Route path="/dashboard/admin/sections"       element={<AdminSections />} />
        <Route path="/dashboard/admin/students"       element={<AdminStudents />} />
        <Route path="/dashboard/admin/faculty"        element={<AdminFaculty />} />
        <Route path="/dashboard/admin/reports"        element={<AdminReports />} />
        <Route path="/dashboard/admin/broadcast"      element={<AdminBroadcast />} />
        <Route path="/dashboard/admin/messages"       element={<AdminMessages />} />

        {/* ── Fallback ── */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  )
}