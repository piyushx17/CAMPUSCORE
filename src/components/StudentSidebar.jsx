import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, ArrowRightLeft, CheckSquare,
  Calendar, MessageSquare, Bell, Mail, LogOut,
  GraduationCap, UserCircle, BookOpen
} from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { label:'Dashboard',        icon:LayoutDashboard, to:'/dashboard/student' },
  { label:'My Section',       icon:Users,           to:'/dashboard/student/sections' },
  { label:'Swap Portal',      icon:ArrowRightLeft,  to:'/dashboard/student/swap' },
]

const academicItems = [
  { label:'Subject Rooms',    icon:BookOpen,        to:'/dashboard/student/rooms' },
  { label:'Attendance',       icon:CheckSquare,     to:'/dashboard/student/attendance' },
  { label:'Calendar',         icon:Calendar,        to:'/dashboard/student/calendar' },
]

const commItems = [
  { label:'Groups',           icon:MessageSquare,   to:'/dashboard/student/groups',   badge:'3' },
  { label:'Direct Messages',  icon:Mail,            to:'/dashboard/student/messages', badge:'2' },
  { label:'Notifications',    icon:Bell,            to:'/dashboard/student/notifications', badge:'5' },
]

// Mock logged-in student — replace with real auth context in Phase 3
const MOCK_STUDENT = {
  name:    'Piyush Pandey',
  roll:    '23051438',
  year:    '3rd Year',
  section: 'Section 7',
  initials:'PP',
}

function NavItem({ item }) {
  return (
    <NavLink
      to={item.to}
      end={item.to === '/dashboard/student'}
      className={({ isActive }) =>
        clsx(
          'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
          isActive
            ? 'bg-brand-bluelight text-brand-blue'
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
        )
      }
    >
      <item.icon size={17} />
      <span className="flex-1">{item.label}</span>
      {item.badge && (
        <span className="bg-red-500 text-white text-[10px] font-bold
                         w-4 h-4 rounded-full flex items-center justify-center">
          {item.badge}
        </span>
      )}
    </NavLink>
  )
}

export default function StudentSidebar() {
  const navigate = useNavigate()

  return (
    <aside className="fixed top-0 left-0 bottom-0 w-56 bg-white border-r
                       border-gray-100 flex flex-col z-40 shadow-sm">

      {/* Brand */}
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2.5 cursor-pointer"
             onClick={() => navigate('/')}>
          <div className="w-8 h-8 bg-gradient-to-br from-brand-blue to-brand-green
                          rounded-lg flex items-center justify-center shadow-sm">
            <GraduationCap size={15} className="text-white" />
          </div>
          <div>
            <span className="font-sora font-bold text-sm text-gray-900 block leading-tight">
              CampusCore
            </span>
            <span className="text-[10px] text-gray-400">KIIT University</span>
          </div>
        </div>
      </div>

      {/* Student card */}
      <div className="px-3 py-3 border-b border-gray-100">
        <div className="flex items-center gap-3 p-2.5 bg-gray-50
                        rounded-xl cursor-pointer hover:bg-gray-100 transition-all"
             onClick={() => navigate('/dashboard/student/profile')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue
                          to-brand-green flex items-center justify-center flex-shrink-0">
            <span className="text-white font-sora font-bold text-xs">
              {MOCK_STUDENT.initials}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">
              {MOCK_STUDENT.name}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {MOCK_STUDENT.roll} · {MOCK_STUDENT.year}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <p className="text-[10px] font-semibold text-gray-400 uppercase
                      tracking-wider px-3 mb-2">Main</p>
        {navItems.map(i => <NavItem key={i.to} item={i} />)}

        <p className="text-[10px] font-semibold text-gray-400 uppercase
                      tracking-wider px-3 pt-4 mb-2">Academic</p>
        {academicItems.map(i => <NavItem key={i.to} item={i} />)}

        <p className="text-[10px] font-semibold text-gray-400 uppercase
                      tracking-wider px-3 pt-4 mb-2">Communication</p>
        {commItems.map(i => <NavItem key={i.to} item={i} />)}
      </nav>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-gray-100">
        <NavLink to="/dashboard/student/profile"
          className={({ isActive }) =>
            clsx('flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-1',
              isActive ? 'bg-brand-bluelight text-brand-blue' : 'text-gray-500 hover:bg-gray-100')
          }>
          <UserCircle size={17} /> My Profile
        </NavLink>
        <button
          onClick={() => navigate('/login')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                     text-sm font-medium text-red-400 hover:bg-red-50
                     hover:text-red-500 transition-all">
          <LogOut size={17} /> Logout
        </button>
      </div>
    </aside>
  )
}