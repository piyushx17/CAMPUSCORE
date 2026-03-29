import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'
import {
  Users, BookOpen, UserCheck, BarChart2,
  Megaphone, AlertTriangle, CheckCircle2,
  ChevronRight, Bell, Zap
} from 'lucide-react'

const BATCH_STATS = [
  { batch:'22', year:'4th Year', students:7420, sections:74, allocated:7420, defaulters:312, allocationOpen:false },
  { batch:'23', year:'3rd Year', students:8150, sections:82, allocated:7890, defaulters:445, allocationOpen:true  },
  { batch:'24', year:'2nd Year', students:8300, sections:83, allocated:8300, defaulters:198, allocationOpen:false },
  { batch:'25', year:'1st Year', students:8900, sections:89, allocated:8900, defaulters:521, allocationOpen:false },
]

export default function AdminDashboard() {
  const navigate          = useNavigate()
  const [activeBatch, setActiveBatch] = useState('All')

  const filtered = activeBatch === 'All'
    ? BATCH_STATS
    : BATCH_STATS.filter(b => b.batch === activeBatch)

  const totals = {
    students:   BATCH_STATS.reduce((s,b) => s+b.students,   0),
    sections:   BATCH_STATS.reduce((s,b) => s+b.sections,   0),
    allocated:  BATCH_STATS.reduce((s,b) => s+b.allocated,  0),
    defaulters: BATCH_STATS.reduce((s,b) => s+b.defaulters, 0),
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar activeBatch={activeBatch} setActiveBatch={setActiveBatch} />
      <div className="ml-56 flex-1 flex flex-col">

        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center justify-between px-6 h-14">
          <div>
            <h1 className="font-sora font-bold text-base text-gray-900">Admin Overview</h1>
            <p className="text-xs text-gray-400">Session 2025–26 · CSE Department</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/dashboard/admin/broadcast')}
              className="flex items-center gap-2 bg-red-50 border border-red-100
                         text-red-600 text-xs font-semibold px-3 py-1.5 rounded-full
                         hover:bg-red-100 transition-all">
              <Zap size={12} /> Emergency Broadcast
            </button>
            <button className="relative p-2 rounded-xl hover:bg-gray-50 transition-all">
              <Bell size={18} className="text-gray-500" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">

          {/* Total Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon:Users,      label:'Total Students',   value:totals.students.toLocaleString(),  color:'blue'  },
              { icon:BookOpen,   label:'Total Sections',   value:totals.sections,                   color:'green' },
              { icon:CheckCircle2,label:'Allocated',       value:totals.allocated.toLocaleString(), color:'green' },
              { icon:AlertTriangle,label:'Defaulters (<75%)',value:totals.defaulters.toLocaleString(),color:'red' },
            ].map((c,i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm
                                       flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                                  ${c.color==='blue'  ? 'bg-brand-bluelight  text-brand-blue'  :
                                    c.color==='green' ? 'bg-brand-greenlight text-brand-green' :
                                                        'bg-red-50            text-red-500'    }`}>
                  <c.icon size={18} />
                </div>
                <div>
                  <p className="font-sora font-bold text-gray-900 text-xl leading-tight">{c.value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{c.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Batch Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((b,i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-sora font-bold text-xl text-gray-900">
                      Batch 20{b.batch}
                    </h3>
                    <p className="text-sm text-gray-400">{b.year} · {b.sections} sections</p>
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs font-semibold
                                    px-3 py-1.5 rounded-full
                                    ${b.allocationOpen
                                      ? 'bg-green-100 text-green-700'
                                      : 'bg-gray-100 text-gray-500'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full
                                       ${b.allocationOpen ? 'bg-brand-green animate-pulse' : 'bg-gray-400'}`} />
                    {b.allocationOpen ? 'Allocation Open' : 'Allocation Closed'}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label:'Students',   val:b.students.toLocaleString(),  color:'text-gray-900'       },
                    { label:'Allocated',  val:b.allocated.toLocaleString(), color:'text-brand-green'    },
                    { label:'Defaulters', val:b.defaulters,                 color:'text-red-500'        },
                  ].map(s => (
                    <div key={s.label} className="bg-gray-50 rounded-xl p-3 text-center">
                      <p className={`font-sora font-bold text-lg ${s.color}`}>{s.val}</p>
                      <p className="text-xs text-gray-400">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Allocation progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Allocation Progress</span>
                    <span>{Math.round((b.allocated/b.students)*100)}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-green rounded-full"
                         style={{width:`${(b.allocated/b.students)*100}%`}} />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => navigate('/dashboard/admin/sections')}
                    className="flex-1 btn-outline text-xs py-2 justify-center">
                    Manage Sections
                  </button>
                  {b.allocationOpen ? (
                    <button className="flex-1 text-xs py-2 px-3 bg-red-50 border border-red-100
                                       text-red-600 font-semibold rounded-xl hover:bg-red-100 transition-all">
                      Close Window
                    </button>
                  ) : (
                    <button className="flex-1 text-xs py-2 px-3 bg-green-50 border border-green-100
                                       text-brand-green font-semibold rounded-xl hover:bg-green-100 transition-all">
                      Open Window
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
            <h3 className="font-sora font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {[
                { icon:BookOpen,   label:'Section Manager', color:'blue',  path:'/dashboard/admin/sections'  },
                { icon:Users,      label:'Students',        color:'green', path:'/dashboard/admin/students'  },
                { icon:UserCheck,  label:'Faculty',         color:'blue',  path:'/dashboard/admin/faculty'   },
                { icon:BarChart2,  label:'Reports',         color:'green', path:'/dashboard/admin/reports'   },
                { icon:Megaphone,  label:'Broadcast',       color:'blue',  path:'/dashboard/admin/broadcast' },
              ].map((q,i) => (
                <button key={i} onClick={() => navigate(q.path)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border
                               transition-all hover:shadow-sm
                               ${q.color==='blue'
                                 ? 'border-blue-100 bg-brand-bluelight hover:border-brand-blue'
                                 : 'border-green-100 bg-brand-greenlight hover:border-brand-green'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                                    ${q.color==='blue'
                                      ? 'bg-brand-blue text-white'
                                      : 'bg-brand-green text-white'}`}>
                    <q.icon size={18} />
                  </div>
                  <span className="text-xs font-medium text-gray-700 text-center">{q.label}</span>
                </button>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}