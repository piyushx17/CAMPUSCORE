import { useNavigate } from 'react-router-dom'
import FacultySidebar from '../../components/FacultySidebar'
import {
  Bell, BookOpen, CheckSquare, FileText,
  Users, ChevronRight, Clock, AlertTriangle, TrendingUp
} from 'lucide-react'

const TODAY = [
  { time:'9:00 AM',  section:'Section 07', subject:'DSA',  room:'Room 301', batch:'23', status:'ongoing' },
  { time:'11:00 AM', section:'Section 12', subject:'DSA',  room:'Room 204', batch:'23', status:'next'    },
  { time:'2:00 PM',  section:'Section 19', subject:'DSA',  room:'Room 105', batch:'23', status:'later'   },
  { time:'4:00 PM',  section:'Section 03', subject:'DSA',  room:'Room 301', batch:'24', status:'later'   },
]

const PENDING = [
  { type:'grade',    subject:'DSA', section:'Section 07', detail:'Assignment 4 — 23 submissions ungraded', urgent:true  },
  { type:'grade',    subject:'DSA', section:'Section 12', detail:'Assignment 4 — 18 submissions ungraded', urgent:true  },
  { type:'attend',   subject:'DSA', section:'Section 19', detail:'Attendance not marked — Mar 19',         urgent:false },
  { type:'grade',    subject:'DSA', section:'Section 03', detail:'Assignment 3 — 31 submissions ungraded', urgent:false },
]

const MY_SECTIONS = [
  { batch:'23', sections:[7,12,19,34,47], subject:'DSA' },
  { batch:'24', sections:[3,8,21],        subject:'DSA' },
]

const statusCfg = {
  ongoing: { label:'ONGOING', cls:'bg-green-100 text-green-600'  },
  next:    { label:'NEXT',    cls:'bg-blue-100  text-brand-blue' },
  later:   { label:'LATER',  cls:'bg-gray-100  text-gray-500'   },
}

export default function FacultyDashboard() {
  const navigate = useNavigate()
  const totalSections = MY_SECTIONS.reduce((s, b) => s + b.sections.length, 0)
  const totalStudents = totalSections * 95  // avg

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <FacultySidebar />
      <div className="ml-56 flex-1 flex flex-col">

        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center justify-between px-6 h-14">
          <div>
            <h1 className="font-sora font-bold text-base text-gray-900">Faculty Dashboard</h1>
            <p className="text-xs text-gray-400">Session 2025–26 · CSE Department</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-xs text-gray-400 bg-gray-50 border border-gray-100
                            px-3 py-1.5 rounded-full font-mono">
              FAC-KIIT-2019
            </div>
            <button className="relative p-2 rounded-xl hover:bg-gray-50 transition-all">
              <Bell size={18} className="text-gray-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">

          {/* Greeting */}
          <div className="bg-gradient-to-r from-brand-green to-brand-blue
                          rounded-2xl p-5 flex items-center justify-between">
            <div>
              <h2 className="font-sora font-bold text-lg text-white mb-0.5">
                Good morning, Dr. Sharma 👋
              </h2>
              <p className="text-white/80 text-sm">
                You have {TODAY.filter(c=>c.status !== 'cancelled').length} classes today.
                DSA — Section 07 is ongoing now.
              </p>
            </div>
            <button onClick={() => navigate('/dashboard/faculty/attendance')}
              className="hidden sm:flex items-center gap-2 bg-white text-brand-green
                         font-semibold text-sm px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-all">
              Take Attendance <ChevronRight size={14} />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon:BookOpen,    label:'Total Sections', value:totalSections,           sub:'Across 2 batches',     color:'green' },
              { icon:Users,       label:'Total Students', value:`~${totalStudents}`,      sub:'Approx enrolled',      color:'blue'  },
              { icon:FileText,    label:'Pending Grades', value:'4 assignments',          sub:'Needs your attention', color:'yellow'},
              { icon:TrendingUp,  label:'Avg Attendance', value:'78%',                    sub:'Across all sections',  color:'green' },
            ].map((c,i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4
                                       shadow-sm flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                                  ${c.color==='green'  ? 'bg-brand-greenlight text-brand-green' :
                                    c.color==='blue'   ? 'bg-brand-bluelight  text-brand-blue'  :
                                                         'bg-yellow-50        text-yellow-500'  }`}>
                  <c.icon size={18} />
                </div>
                <div>
                  <p className="font-sora font-bold text-gray-900 text-base leading-tight">{c.value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{c.label}</p>
                  <p className="text-[11px] text-gray-300 mt-0.5">{c.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {/* Today's Classes */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-sora font-semibold text-gray-900">Today's Classes</h3>
                <span className="text-xs text-gray-400">
                  {new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short'})}
                </span>
              </div>
              <div className="space-y-3">
                {TODAY.map((c,i) => {
                  const scfg = statusCfg[c.status]
                  return (
                    <div key={i}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all
                                   ${c.status==='ongoing' ? 'border-green-100 bg-green-50' : 'border-gray-50'}`}>
                      <div className="text-center min-w-[52px]">
                        <p className="font-mono text-xs text-gray-500">{c.time.split(' ')[0]}</p>
                        <p className="font-mono text-[10px] text-gray-300">{c.time.split(' ')[1]}</p>
                      </div>
                      <div className={`w-0.5 self-stretch rounded-full
                                        ${c.status==='ongoing' ? 'bg-brand-green' : 'bg-gray-200'}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800">{c.section}</p>
                        <p className="text-xs text-gray-400">{c.subject} · {c.room} · Batch 20{c.batch}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${scfg.cls}`}>
                          {scfg.label}
                        </span>
                        {c.status === 'ongoing' && (
                          <button
                            onClick={() => navigate('/dashboard/faculty/attendance')}
                            className="text-[10px] text-brand-green hover:underline">
                            Take Attendance
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Pending Actions */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-sora font-semibold text-gray-900">Pending Actions</h3>
                <span className="text-xs bg-red-100 text-red-600 font-bold
                                 px-2 py-1 rounded-full">
                  {PENDING.length} items
                </span>
              </div>
              <div className="space-y-2">
                {PENDING.map((p,i) => (
                  <div key={i}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer
                                 transition-all hover:shadow-sm
                                 ${p.urgent
                                   ? 'border-red-100 bg-red-50'
                                   : 'border-gray-100 hover:border-gray-200'}`}
                    onClick={() => navigate(
                      p.type === 'grade'
                        ? '/dashboard/faculty/assignments'
                        : '/dashboard/faculty/attendance'
                    )}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0
                                      ${p.urgent ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-400'}`}>
                      {p.type === 'grade'
                        ? <FileText size={14} />
                        : <CheckSquare size={14} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{p.section}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{p.detail}</p>
                    </div>
                    {p.urgent && <AlertTriangle size={14} className="text-red-400 flex-shrink-0 mt-0.5" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* My Sections Overview */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-sora font-semibold text-gray-900">My Sections</h3>
              <button onClick={() => navigate('/dashboard/faculty/sections')}
                className="text-xs text-brand-green hover:underline flex items-center gap-1">
                View All <ChevronRight size={12} />
              </button>
            </div>
            <div className="space-y-4">
              {MY_SECTIONS.map((b,i) => (
                <div key={i}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-gray-500 bg-gray-100
                                     px-2.5 py-1 rounded-full">
                      Batch 20{b.batch} · {b.subject}
                    </span>
                    <span className="text-xs text-gray-400">{b.sections.length} sections</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {b.sections.map(n => (
                      <button key={n}
                        onClick={() => navigate('/dashboard/faculty/attendance')}
                        className="bg-brand-greenlight border border-green-100 text-brand-green
                                   font-sora font-semibold text-sm px-3 py-1.5 rounded-xl
                                   hover:border-brand-green transition-all">
                        S{n < 10 ? '0'+n : n}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}