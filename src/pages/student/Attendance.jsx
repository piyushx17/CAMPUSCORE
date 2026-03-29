import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'
import { ArrowLeft, AlertTriangle, CheckCircle2, Info } from 'lucide-react'

const SUBJECTS = [
  { code:'DSA',  name:'Design & Analysis of Algorithms', teacher:'Dr. Sharma',
    attended:18, total:22, classes:[
      {d:1,s:'P'},{d:2,s:'-'},{d:3,s:'P'},{d:4,s:'P'},{d:5,s:'P'},
      {d:6,s:'-'},{d:7,s:'-'},{d:8,s:'P'},{d:9,s:'P'},{d:10,s:'P'},
      {d:11,s:'P'},{d:12,s:'A'},{d:13,s:'-'},{d:14,s:'-'},{d:15,s:'P'},
      {d:16,s:'A'},{d:17,s:'P'},{d:18,s:'P'},{d:19,s:'P'},{d:20,s:'-'},
      {d:21,s:'-'},{d:22,s:'P'},{d:23,s:'P'},{d:24,s:'P'},{d:25,s:'-'},
      {d:26,s:'-'},{d:27,s:'-'},{d:28,s:'P'},{d:29,s:'P'},{d:30,s:'P'},
      {d:31,s:'-'},
    ]},
  { code:'OS',   name:'Operating Systems',               teacher:'Prof. Mishra',
    attended:14, total:22, classes:[
      {d:1,s:'-'},{d:2,s:'P'},{d:3,s:'-'},{d:4,s:'P'},{d:5,s:'P'},
      {d:6,s:'-'},{d:7,s:'-'},{d:8,s:'A'},{d:9,s:'A'},{d:10,s:'P'},
      {d:11,s:'P'},{d:12,s:'-'},{d:13,s:'-'},{d:14,s:'P'},{d:15,s:'P'},
      {d:16,s:'-'},{d:17,s:'A'},{d:18,s:'P'},{d:19,s:'P'},{d:20,s:'-'},
      {d:21,s:'-'},{d:22,s:'A'},{d:23,s:'P'},{d:24,s:'-'},{d:25,s:'-'},
      {d:26,s:'-'},{d:27,s:'-'},{d:28,s:'-'},{d:29,s:'-'},{d:30,s:'-'},
      {d:31,s:'-'},
    ]},
  { code:'DBMS', name:'Database Management Systems',      teacher:'Dr. Nanda',
    attended:20, total:22, classes:[
      {d:1,s:'P'},{d:2,s:'P'},{d:3,s:'-'},{d:4,s:'P'},{d:5,s:'P'},
      {d:6,s:'-'},{d:7,s:'-'},{d:8,s:'P'},{d:9,s:'P'},{d:10,s:'P'},
      {d:11,s:'P'},{d:12,s:'P'},{d:13,s:'-'},{d:14,s:'-'},{d:15,s:'P'},
      {d:16,s:'P'},{d:17,s:'P'},{d:18,s:'P'},{d:19,s:'A'},{d:20,s:'-'},
      {d:21,s:'-'},{d:22,s:'P'},{d:23,s:'P'},{d:24,s:'P'},{d:25,s:'-'},
      {d:26,s:'-'},{d:27,s:'-'},{d:28,s:'A'},{d:29,s:'P'},{d:30,s:'P'},
      {d:31,s:'-'},
    ]},
  { code:'CN',   name:'Computer Networks',                teacher:'Dr. Rao',
    attended:11, total:22, classes:[
      {d:1,s:'P'},{d:2,s:'A'},{d:3,s:'-'},{d:4,s:'A'},{d:5,s:'P'},
      {d:6,s:'-'},{d:7,s:'-'},{d:8,s:'P'},{d:9,s:'A'},{d:10,s:'A'},
      {d:11,s:'P'},{d:12,s:'A'},{d:13,s:'-'},{d:14,s:'-'},{d:15,s:'A'},
      {d:16,s:'P'},{d:17,s:'P'},{d:18,s:'A'},{d:19,s:'P'},{d:20,s:'-'},
      {d:21,s:'-'},{d:22,s:'P'},{d:23,s:'A'},{d:24,s:'-'},{d:25,s:'-'},
      {d:26,s:'-'},{d:27,s:'-'},{d:28,s:'-'},{d:29,s:'-'},{d:30,s:'-'},
      {d:31,s:'-'},
    ]},
  { code:'TOC',  name:'Theory of Computation',            teacher:'Prof. Singh',
    attended:17, total:22, classes:[
      {d:1,s:'-'},{d:2,s:'P'},{d:3,s:'P'},{d:4,s:'-'},{d:5,s:'P'},
      {d:6,s:'-'},{d:7,s:'-'},{d:8,s:'P'},{d:9,s:'P'},{d:10,s:'-'},
      {d:11,s:'P'},{d:12,s:'P'},{d:13,s:'-'},{d:14,s:'-'},{d:15,s:'A'},
      {d:16,s:'P'},{d:17,s:'P'},{d:18,s:'P'},{d:19,s:'A'},{d:20,s:'-'},
      {d:21,s:'-'},{d:22,s:'P'},{d:23,s:'P'},{d:24,s:'P'},{d:25,s:'-'},
      {d:26,s:'-'},{d:27,s:'-'},{d:28,s:'P'},{d:29,s:'A'},{d:30,s:'P'},
      {d:31,s:'-'},
    ]},
  { code:'WT',   name:'Web Technologies',                 teacher:'Ms. Priya',
    attended:22, total:22, classes:[
      {d:1,s:'P'},{d:2,s:'P'},{d:3,s:'-'},{d:4,s:'P'},{d:5,s:'P'},
      {d:6,s:'-'},{d:7,s:'-'},{d:8,s:'P'},{d:9,s:'P'},{d:10,s:'P'},
      {d:11,s:'P'},{d:12,s:'P'},{d:13,s:'-'},{d:14,s:'-'},{d:15,s:'P'},
      {d:16,s:'P'},{d:17,s:'P'},{d:18,s:'P'},{d:19,s:'P'},{d:20,s:'-'},
      {d:21,s:'-'},{d:22,s:'P'},{d:23,s:'P'},{d:24,s:'P'},{d:25,s:'-'},
      {d:26,s:'-'},{d:27,s:'-'},{d:28,s:'P'},{d:29,s:'P'},{d:30,s:'P'},
      {d:31,s:'-'},
    ]},
]

function getPct(attended, total) {
  return total === 0 ? 0 : Math.round((attended / total) * 100)
}

function getStatus(pct) {
  if (pct >= 75) return 'safe'
  if (pct >= 60) return 'warning'
  return 'critical'
}

function classesNeeded(attended, total) {
  // How many consecutive classes to reach 75%
  let a = attended, t = total
  let needed = 0
  while (getPct(a, t) < 75 && needed < 50) {
    a++; t++; needed++
  }
  return needed
}

const statusCfg = {
  safe:     { bar:'bg-brand-green',  text:'text-brand-green', badge:'bg-green-100 text-green-700',    label:'Safe ✓'    },
  warning:  { bar:'bg-yellow-400',   text:'text-yellow-600',  badge:'bg-yellow-100 text-yellow-700',  label:'Warning ⚠' },
  critical: { bar:'bg-red-500',      text:'text-red-500',     badge:'bg-red-100 text-red-600',        label:'Critical ✕'},
}

const dayStatus = {
  'P': { bg:'bg-green-100 border-green-200 text-green-700',  label:'P' },
  'A': { bg:'bg-red-100 border-red-200 text-red-600',        label:'A' },
  'E': { bg:'bg-yellow-100 border-yellow-200 text-yellow-600',label:'E' },
  '-': { bg:'bg-gray-50 border-gray-100 text-gray-300',      label:''  },
}

const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

export default function Attendance() {
  const navigate = useNavigate()

  const overall = Math.round(
    SUBJECTS.reduce((sum, s) => sum + getPct(s.attended, s.total), 0) / SUBJECTS.length
  )
  const overallStatus = getStatus(overall)
  const cfg = statusCfg[overallStatus]

  // Stroke dasharray for circle
  const radius = 42
  const circum = 2 * Math.PI * radius
  const offset = circum - (overall / 100) * circum

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <StudentSidebar />

      <div className="ml-56 flex-1 flex flex-col">

        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center gap-3 px-6 h-14">
          <button onClick={() => navigate('/dashboard/student')}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-all
                       text-gray-400 hover:text-gray-700">
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="font-sora font-bold text-base text-gray-900">My Attendance</h1>
            <p className="text-xs text-gray-400">Section 7 · CSE 3rd Year · Session 2025–26</p>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-5">

          {/* Overall Card */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6
                          flex flex-col sm:flex-row items-center gap-6">
            {/* Circle */}
            <div className="relative flex-shrink-0">
              <svg width="110" height="110" viewBox="0 0 110 110">
                <circle cx="55" cy="55" r={radius} fill="none"
                  stroke="#F1F5F9" strokeWidth="10" />
                <circle cx="55" cy="55" r={radius} fill="none"
                  stroke={overall >= 75 ? '#16A34A' : overall >= 60 ? '#FBBF24' : '#EF4444'}
                  strokeWidth="10"
                  strokeDasharray={circum}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  transform="rotate(-90 55 55)"
                  style={{ transition:'stroke-dashoffset 1s ease' }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`font-sora font-extrabold text-2xl ${cfg.text}`}>
                  {overall}%
                </span>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-sora font-bold text-xl text-gray-900 mb-1">
                Overall Attendance
              </h2>
              <p className="text-gray-500 text-sm mb-3">
                Across all 6 subjects — Semester 5 & 6
              </p>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2 max-w-xs">
                <div className={`h-full rounded-full ${cfg.bar} transition-all duration-1000`}
                     style={{ width:`${overall}%` }} />
              </div>
              <p className="text-xs text-gray-400">
                Minimum required: <strong className="text-gray-600">75%</strong>
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:ml-auto">
              <div className={`text-center px-5 py-3 rounded-2xl border
                               ${overall >= 75
                                 ? 'bg-green-50 border-green-100'
                                 : 'bg-red-50 border-red-100'}`}>
                {overall >= 75
                  ? <><CheckCircle2 size={20} className="text-brand-green mx-auto mb-1" />
                      <p className="text-xs font-semibold text-green-700">You're Safe</p></>
                  : <><AlertTriangle size={20} className="text-red-500 mx-auto mb-1" />
                      <p className="text-xs font-semibold text-red-600">Action Needed</p></>
                }
              </div>
            </div>
          </div>

          {/* Subject Breakdown */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
            <h3 className="font-sora font-semibold text-gray-900 mb-4">
              Subject-wise Breakdown
            </h3>
            <div className="space-y-3">
              {SUBJECTS.map((s, i) => {
                const pct    = getPct(s.attended, s.total)
                const status = getStatus(pct)
                const scfg   = statusCfg[status]
                const needed = classesNeeded(s.attended, s.total)
                return (
                  <div key={i}
                    className="flex items-center gap-4 p-4 bg-gray-50
                               border border-gray-100 rounded-2xl hover:border-gray-200
                               transition-all">
                    <div className="w-14 h-14 rounded-xl bg-white border border-gray-100
                                    flex items-center justify-center flex-shrink-0 shadow-sm">
                      <span className="font-sora font-bold text-xs text-gray-600">
                        {s.code}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-semibold text-gray-800 truncate pr-3">
                          {s.name}
                        </p>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5
                                          rounded-full flex-shrink-0 ${scfg.badge}`}>
                          {scfg.label}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mb-2">
                        {s.teacher} · {s.attended}/{s.total} classes
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${scfg.bar}`}
                               style={{ width:`${pct}%` }} />
                        </div>
                        <span className={`font-sora font-bold text-sm w-10
                                          text-right ${scfg.text}`}>
                          {pct}%
                        </span>
                      </div>
                      {status !== 'safe' && needed > 0 && (
                        <p className={`text-xs mt-1.5 flex items-center gap-1
                                        ${status === 'critical' ? 'text-red-500' : 'text-yellow-600'}`}>
                          <AlertTriangle size={10} />
                          Attend next {needed} consecutive class{needed > 1 ? 'es' : ''} to reach 75%
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Monthly Calendar Log */}
          {SUBJECTS.map((s, si) => {
            const pct = getPct(s.attended, s.total)
            const status = getStatus(pct)
            const scfg = statusCfg[status]
            return (
              <div key={si}
                className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-sora font-semibold text-gray-900">
                      {s.name}
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">
                      March 2025 · {s.teacher}
                    </p>
                  </div>
                  <span className={`font-sora font-bold text-xl ${scfg.text}`}>
                    {pct}%
                  </span>
                </div>

                {/* Day headers */}
                <div className="grid grid-cols-7 gap-1 mb-1">
                  {DAYS.map(d => (
                    <div key={d}
                      className="text-center text-[10px] font-semibold
                                 text-gray-400 uppercase py-1">
                      {d}
                    </div>
                  ))}
                </div>

                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-1">
                  {/* Offset: March 1 2025 is Saturday — offset 5 */}
                  {Array.from({ length: 5 }, (_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {s.classes.map((c, ci) => {
                    const ds = dayStatus[c.s]
                    return (
                      <div key={ci}
                        className={`aspect-square rounded-lg border text-[11px] font-semibold
                                     flex items-center justify-center ${ds.bg}`}>
                        {c.d}
                      </div>
                    )
                  })}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50">
                  {[
                    { label:'Present', bg:'bg-green-100 border-green-200 text-green-700' },
                    { label:'Absent',  bg:'bg-red-100 border-red-200 text-red-600'       },
                    { label:'No Class',bg:'bg-gray-50 border-gray-100 text-gray-300'     },
                  ].map(l => (
                    <div key={l.label} className="flex items-center gap-1.5">
                      <div className={`w-4 h-4 rounded border text-[9px] flex items-center
                                        justify-center font-bold ${l.bg}`}>
                        {l.label === 'Present' ? 'P' : l.label === 'Absent' ? 'A' : ''}
                      </div>
                      <span className="text-xs text-gray-400">{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}

        </main>
      </div>
    </div>
  )
}