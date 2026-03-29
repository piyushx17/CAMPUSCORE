import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, BookOpen, UserCheck,
  BarChart2, Megaphone, LogOut, GraduationCap,
  Shield, MessageSquare
} from 'lucide-react'
import clsx from 'clsx'

const NAV = [
  { label:'Overview',        icon:LayoutDashboard, to:'/dashboard/admin',           end:true },
  { label:'Section Manager', icon:BookOpen,        to:'/dashboard/admin/sections'            },
  { label:'Students',        icon:Users,           to:'/dashboard/admin/students'            },
  { label:'Faculty',         icon:UserCheck,       to:'/dashboard/admin/faculty'             },
  { label:'Reports',         icon:BarChart2,       to:'/dashboard/admin/reports'             },
  { label:'Broadcast',       icon:Megaphone,       to:'/dashboard/admin/broadcast'           },
  { label:'Messages',        icon:MessageSquare,   to:'/dashboard/admin/messages'            },
]

const BATCHES = ['All', '22', '23', '24', '25']

export default function AdminSidebar({ activeBatch, setActiveBatch }) {
  const navigate = useNavigate()

  return (
    <aside className="fixed top-0 left-0 bottom-0 w-56 bg-white border-r
                       border-gray-100 flex flex-col z-40 shadow-sm">

      {/* Brand */}
      <div
        className="px-4 py-4 border-b border-gray-100 cursor-pointer"
        onClick={() => navigate('/')}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-blue to-brand-green
                          rounded-lg flex items-center justify-center shadow-sm">
            <GraduationCap size={15} className="text-white" />
          </div>
          <div>
            <span className="font-sora font-bold text-sm text-gray-900 block leading-tight">
              CampusCore
            </span>
            <span className="text-[10px] text-gray-400">Admin Portal</span>
          </div>
        </div>
      </div>

      {/* Admin Card */}
      <div className="px-3 py-3 border-b border-gray-100">
        <div className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-xl">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue
                          to-brand-bluedark flex items-center justify-center flex-shrink-0">
            <Shield size={15} className="text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-800">Admin Panel</p>
            <p className="text-xs text-gray-400">CSE Department</p>
          </div>
        </div>
      </div>

      {/* Batch Filter */}
      {setActiveBatch && (
        <div className="px-3 py-3 border-b border-gray-100">
          <p className="text-[10px] font-semibold text-gray-400 uppercase
                        tracking-wider mb-2 px-1">
            Batch Filter
          </p>
          <div className="flex flex-wrap gap-1.5">
            {BATCHES.map(b => (
              <button
                key={b}
                onClick={() => setActiveBatch(b)}
                className={`text-xs font-semibold px-2.5 py-1 rounded-lg
                             border transition-all
                             ${activeBatch === b
                               ? 'bg-brand-blue text-white border-brand-blue'
                               : 'bg-gray-50 text-gray-500 border-gray-100 hover:border-gray-300'}`}
              >
                {b === 'All' ? 'All' : `20${b}`}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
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
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-3 border-t border-gray-100">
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