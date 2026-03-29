import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'
import {
  Bell, ChevronRight, BookOpen, CheckSquare,
  ArrowRightLeft, Users, Calendar, MessageSquare,
  Clock, TrendingUp, AlertTriangle, CheckCircle2
} from 'lucide-react'
import { getBatchSubjects } from '../../utils/rollParser'

// Mock data — replaced by real API in Phase 3
const STUDENT = {
  name: 'Piyush Pandey', roll: '23051438',
  year: '3rd Year', section: 'Section 7',
  semester: 'Semester 5 & 6', branch: 'CSE',
  batch: '2023–2027', session: '2025–2026',
}

const TODAY_CLASSES = [
  { time:'9:00 AM',  subject:'Data Structures & Algorithms', room:'Room 301 — Block A', teacher:'Dr. Sharma',    status:'live'    },
  { time:'11:00 AM', subject:'Operating Systems',            room:'Room 204 — Block B', teacher:'Prof. Mishra',  status:'next'    },
  { time:'2:00 PM',  subject:'Computer Networks',            room:'Lab B — Block C',    teacher:'Dr. Nanda',     status:'later'   },
  { time:'4:00 PM',  subject:'Web Technologies',             room:'Room 105 — Block A', teacher:'Ms. Priya',     status:'cancelled'},
]

const NOTIFICATIONS = [
  { type:'urgent', color:'red',    title:'Exam Schedule Released',           sub:'Mid-semester exams start March 28',         time:'2m ago' },
  { type:'info',   color:'blue',   title:'Section Allocation Window Open',   sub:'47 minutes remaining to choose your section', time:'15m ago' },
  { type:'info',   color:'blue',   title:'New material in DSA Group',        sub:'Dr. Sharma uploaded Graph Algorithms.pdf',   time:'1h ago' },
  { type:'warn',   color:'yellow', title:'Assignment Due Tomorrow',          sub:'OOPS Assignment 3 — submit by 11:59 PM',     time:'3h ago' },
  { type:'ok',     color:'green',  title:'Swap Request Confirmed',           sub:'Your swap with Roll 22053089 is complete',   time:'Yesterday' },
]

const ATTENDANCE = [
  { subject:'DSA',      pct:81, status:'safe'     },
  { subject:'OS',       pct:63, status:'warning'  },
  { subject:'DBMS',     pct:90, status:'safe'     },
  { subject:'CN',       pct:50, status:'critical' },
  { subject:'TOC',      pct:77, status:'safe'     },
  { subject:'Web Tech', pct:100,status:'safe'     },
]

const dotColor = { red:'bg-red-500', blue:'bg-brand-blue', yellow:'bg-yellow-400', green:'bg-brand-green' }
const statusConfig = {
  live:      { label:'LIVE',      cls:'bg-green-100  text-green-600'  },
  next:      { label:'NEXT',      cls:'bg-blue-100   text-brand-blue' },
  later:     { label:'LATER',     cls:'bg-gray-100   text-gray-500'   },
  cancelled: { label:'CANCELLED', cls:'bg-red-100    text-red-400'    },
}
const attConfig = {
  safe:     { bar:'bg-brand-green', text:'text-brand-green', badge:'bg-green-100 text-green-700',   label:'Safe'     },
  warning:  { bar:'bg-yellow-400',  text:'text-yellow-600',  badge:'bg-yellow-100 text-yellow-700', label:'Warning'  },
  critical: { bar:'bg-red-500',     text:'text-red-500',     badge:'bg-red-100 text-red-600',       label:'Critical' },
}

export default function StudentDashboard() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <StudentSidebar />

      <div className="ml-56 flex-1 flex flex-col min-h-screen">

        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center justify-between px-6 h-14">
          <div>
            <h1 className="font-sora font-bold text-base text-gray-900">Dashboard</h1>
            <p className="text-xs text-gray-400">{STUDENT.session} · {STUDENT.semester}</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Allocation timer — shows when window is open */}
            <button
              onClick={() => navigate('/dashboard/student/sections')}
              className="flex items-center gap-2 bg-green-50 border border-green-200
                         text-brand-green text-xs font-semibold px-3 py-1.5 rounded-full
                         hover:bg-green-100 transition-all">
              <span className="w-1.5 h-1.5 bg-brand-green rounded-full animate-pulse" />
              Allocation Open — 47:23
            </button>
            <button className="relative p-2 rounded-xl hover:bg-gray-50 transition-all">
              <Bell size={18} className="text-gray-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 space-y-6">

          {/* Greeting Banner */}
          <div className="bg-gradient-to-r from-brand-blue to-brand-green
                          rounded-2xl p-5 flex items-center justify-between">
            <div>
              <h2 className="font-sora font-bold text-lg text-white mb-0.5">
                Good morning, {STUDENT.name.split(' ')[0]} 👋
              </h2>
              <p className="text-white/80 text-sm">
                You have {TODAY_CLASSES.filter(c => c.status !== 'cancelled').length} classes today.
                DSA starts in 42 minutes.
              </p>
            </div>
            <button
              onClick={() => navigate('/dashboard/student/sections')}
              className="hidden sm:flex items-center gap-2 bg-white text-brand-blue
                         font-semibold text-sm px-4 py-2.5 rounded-xl
                         hover:bg-gray-50 transition-all">
              Choose Section <ChevronRight size={14} />
            </button>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon:Users,        label:'My Section',     value:STUDENT.section,    sub:'CSE Batch A',     color:'blue',   action:() => navigate('/dashboard/student/sections') },
              { icon:TrendingUp,   label:'Avg Attendance', value:'78.5%',            sub:'3 subjects safe', color:'green',  action:() => navigate('/dashboard/student/attendance') },
              { icon:Clock,        label:'Classes Today',  value:'3 Active',         sub:'1 cancelled',     color:'blue',   action:null },
              { icon:BookOpen,     label:'Pending Work',   value:'2 Assignments',    sub:'1 due tomorrow',  color:'yellow', action:null },
            ].map((c, i) => (
              <div key={i}
                onClick={c.action}
                className={`bg-white border border-gray-100 rounded-2xl p-4
                            shadow-sm flex items-start gap-3 transition-all
                            ${c.action ? 'cursor-pointer hover:border-blue-100 hover:shadow-md' : ''}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                                  ${c.color === 'blue'   ? 'bg-brand-bluelight  text-brand-blue'  :
                                    c.color === 'green'  ? 'bg-brand-greenlight text-brand-green' :
                                                           'bg-yellow-50        text-yellow-500'  }`}>
                  <c.icon size={18} />
                </div>
                <div>
                  <p className="font-sora font-bold text-gray-900 text-base leading-tight">
                    {c.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{c.label}</p>
                  <p className="text-[11px] text-gray-300 mt-0.5">{c.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Schedule + Notifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {/* Today's Schedule */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-sora font-semibold text-gray-900">Today's Schedule</h3>
                <button
                  onClick={() => navigate('/dashboard/student/calendar')}
                  className="text-xs text-brand-blue hover:underline flex items-center gap-1">
                  Full Calendar <ChevronRight size={12} />
                </button>
              </div>
              <div className="space-y-3">
                {TODAY_CLASSES.map((c, i) => {
                  const s = statusConfig[c.status]
                  return (
                    <div key={i}
                      className={`flex items-start gap-3 p-3 rounded-xl border transition-all
                                   ${c.status === 'live'
                                     ? 'border-green-100 bg-green-50'
                                     : c.status === 'cancelled'
                                     ? 'border-gray-100 bg-gray-50 opacity-60'
                                     : 'border-gray-50 hover:border-gray-100'}`}>
                      <div className="text-center min-w-[52px]">
                        <p className="font-mono text-xs text-gray-400">{c.time.split(' ')[0]}</p>
                        <p className="font-mono text-[10px] text-gray-300">{c.time.split(' ')[1]}</p>
                      </div>
                      <div className={`w-0.5 self-stretch rounded-full
                                        ${c.status === 'live'      ? 'bg-brand-green' :
                                          c.status === 'cancelled' ? 'bg-red-300'     : 'bg-gray-200'}`} />
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate
                                        ${c.status === 'cancelled' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                          {c.subject}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5 truncate">{c.room} · {c.teacher}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-lg whitespace-nowrap ${s.cls}`}>
                        {s.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-sora font-semibold text-gray-900">Notifications</h3>
                <span className="text-[10px] font-bold bg-red-100 text-red-500
                                 px-2 py-1 rounded-full">5 new</span>
              </div>
              <div className="space-y-1">
                {NOTIFICATIONS.map((n, i) => (
                  <div key={i}
                    className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer
                                 transition-all hover:bg-gray-50
                                 ${n.type === 'urgent' ? 'bg-red-50' : ''}`}>
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${dotColor[n.color]}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800">{n.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5 leading-snug">{n.sub}</p>
                      <p className="text-[11px] text-gray-300 mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Attendance Summary */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-sora font-semibold text-gray-900">Attendance Summary</h3>
              <button
                onClick={() => navigate('/dashboard/student/attendance')}
                className="text-xs text-brand-blue hover:underline flex items-center gap-1">
                View Details <ChevronRight size={12} />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {ATTENDANCE.map((a, i) => {
                const cfg = attConfig[a.status]
                return (
                  <div key={i} className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
                    <p className="text-xs font-semibold text-gray-600 mb-2">{a.subject}</p>
                    <div className={`font-sora font-bold text-xl ${cfg.text}`}>{a.pct}%</div>
                    <div className="h-1.5 bg-gray-200 rounded-full mt-2 mb-2 overflow-hidden">
                      <div className={`h-full rounded-full ${cfg.bar}`}
                           style={{ width:`${a.pct}%` }} />
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.badge}`}>
                      {cfg.label}
                    </span>
                    {a.status === 'critical' && (
                      <p className="text-[10px] text-red-400 mt-1 flex items-center justify-center gap-0.5">
                        <AlertTriangle size={9} /> Below 60%
                      </p>
                    )}
                    {a.status === 'warning' && (
                      <p className="text-[10px] text-yellow-500 mt-1 flex items-center justify-center gap-0.5">
                        <AlertTriangle size={9} /> Below 75%
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
            <h3 className="font-sora font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {[
                { icon:Users,           label:'Choose Section',   color:'blue',   action:'/dashboard/student/sections'   },
                { icon:ArrowRightLeft,  label:'Swap Section',     color:'green',  action:'/dashboard/student/swap'       },
                { icon:CheckSquare,     label:'My Attendance',    color:'blue',   action:'/dashboard/student/attendance' },
                { icon:BookOpen,        label:'Subject Rooms',    color:'green',  action:'/dashboard/student/rooms'      },
                { icon:Calendar,        label:'Calendar',         color:'blue',   action:'/dashboard/student/calendar'   },
                { icon:MessageSquare,   label:'Direct Messages',  color:'green',  action:'/dashboard/student/messages'   },
              ].map((q, i) => (
                <button key={i}
                  onClick={() => navigate(q.action)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border
                              transition-all hover:shadow-sm
                              ${q.color === 'blue'
                                ? 'border-blue-100 bg-brand-bluelight hover:border-brand-blue'
                                : 'border-green-100 bg-brand-greenlight hover:border-brand-green'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                                    ${q.color === 'blue'
                                      ? 'bg-brand-blue text-white'
                                      : 'bg-brand-green text-white'}`}>
                    <q.icon size={18} />
                  </div>
                  <span className="text-xs font-medium text-gray-700 text-center leading-snug">
                    {q.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}