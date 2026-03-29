import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, BookOpen, CheckSquare, FileText,
  UserCircle, LogOut, GraduationCap, Mail, Calendar
} from 'lucide-react'
import clsx from 'clsx'

const NAV = [
  { label:'Dashboard',   icon:LayoutDashboard, to:'/dashboard/faculty',             end:true  },
  { label:'My Sections', icon:BookOpen,        to:'/dashboard/faculty/sections'               },
  { label:'Attendance',  icon:CheckSquare,     to:'/dashboard/faculty/attendance'             },
  { label:'Assignments', icon:FileText,        to:'/dashboard/faculty/assignments', badge:'4' },
]

const ACADEMIC = [
  { label:'Messages',    icon:Mail,            to:'/dashboard/faculty/messages',    badge:'3' },
]

const FACULTY = {
  name:     'Dr. Sharma',
  id:       'FAC-KIIT-2019',
  dept:     'School of CSE',
  initials: 'DS',
}

function NavItem({ item }) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        clsx(
          'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
          isActive
            ? 'bg-brand-greenlight text-brand-green'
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

export default function FacultySidebar() {
  const navigate = useNavigate()

  return (
    <aside className="fixed top-0 left-0 bottom-0 w-56 bg-white border-r
                       border-gray-100 flex flex-col z-40 shadow-sm">

      {/* Brand */}
      <div className="px-4 py-4 border-b border-gray-100 cursor-pointer"
           onClick={() => navigate('/')}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-blue to-brand-green
                          rounded-lg flex items-center justify-center shadow-sm">
            <GraduationCap size={15} className="text-white" />
          </div>
          <div>
            <span className="font-sora font-bold text-sm text-gray-900 block leading-tight">
              CampusCore
            </span>
            <span className="text-[10px] text-gray-400">Faculty Portal</span>
          </div>
        </div>
      </div>

      {/* Faculty Card */}
      <div className="px-3 py-3 border-b border-gray-100">
        <div
          className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-xl
                     cursor-pointer hover:bg-gray-100 transition-all"
          onClick={() => navigate('/dashboard/faculty/profile')}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-green
                          to-brand-greendark flex items-center justify-center flex-shrink-0">
            <span className="text-white font-sora font-bold text-xs">
              {FACULTY.initials}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">{FACULTY.name}</p>
            <p className="text-xs text-gray-400 truncate">{FACULTY.dept}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">

        <p className="text-[10px] font-semibold text-gray-400 uppercase
                      tracking-wider px-3 mb-2">
          Main
        </p>
        {NAV.map(i => <NavItem key={i.to} item={i} />)}

        <p className="text-[10px] font-semibold text-gray-400 uppercase
                      tracking-wider px-3 pt-4 mb-2">
          Communication
        </p>
        {ACADEMIC.map(i => <NavItem key={i.to} item={i} />)}

      </nav>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-gray-100 space-y-1">
        <NavLink
          to="/dashboard/faculty/profile"
          className={({ isActive }) =>
            clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
              isActive
                ? 'bg-brand-greenlight text-brand-green'
                : 'text-gray-500 hover:bg-gray-100'
            )
          }
        >
          <UserCircle size={17} /> My Profile
        </NavLink>
        <button
          onClick={() => navigate('/login')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm
                     font-medium text-red-400 hover:bg-red-50 hover:text-red-500 transition-all"
        >
          <LogOut size={17} /> Logout
        </button>
      </div>

    </aside>
  )
}