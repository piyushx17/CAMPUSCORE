import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FacultySidebar from '../../components/FacultySidebar'
import { ArrowLeft, Save, CheckCircle2, Users } from 'lucide-react'

const STUDENT_NAMES = [
  'Piyush Pandey','Rahul Mehta','Priya Singh','Aditya Kumar','Sneha Patel',
  'Rohan Gupta','Anjali Sharma','Vikas Joshi','Neha Das','Amit Roy',
  'Kavita Nair','Suresh Reddy','Divya Menon','Rajesh Iyer','Pooja Verma',
  'Kiran Rao','Deepak Singh','Meena Pillai','Arjun Nair','Sonia Gupta',
  'Varun Shah','Ritu Sharma','Manish Kumar','Asha Reddy','Prakash Rao',
  'Swati Jain','Nikhil Kapoor','Tanvi Patel',
]

const STUDENTS = STUDENT_NAMES.map((name, i) => ({
  roll: `2305${String(1438 + i).padStart(4, '0')}`,
  name,
}))

const STATUS_OPTIONS = ['P', 'A', 'L', 'E']

const statusStyle = {
  P:  { btn: 'bg-green-100  border-green-300  text-green-700',  label: 'Present' },
  A:  { btn: 'bg-red-100    border-red-300    text-red-600',    label: 'Absent'  },
  L:  { btn: 'bg-yellow-100 border-yellow-300 text-yellow-700', label: 'Late'    },
  E:  { btn: 'bg-blue-100   border-blue-300   text-brand-blue', label: 'Excused' },
  '': { btn: 'bg-gray-50    border-gray-200   text-gray-400',   label: '?'       },
}

export default function FacultyAttendance() {
  const navigate = useNavigate()
  const [section,    setSection]    = useState('07')
  const [attendance, setAttendance] = useState({})
  const [submitted,  setSubmitted]  = useState(false)

  const marked    = Object.keys(attendance).length
  const total     = STUDENTS.length
  const counts    = {
    P: Object.values(attendance).filter(v => v === 'P').length,
    A: Object.values(attendance).filter(v => v === 'A').length,
    L: Object.values(attendance).filter(v => v === 'L').length,
    E: Object.values(attendance).filter(v => v === 'E').length,
  }

  function markAll(status) {
    const all = {}
    STUDENTS.forEach(s => { all[s.roll] = status })
    setAttendance(all)
  }

  function mark(roll, status) {
    setAttendance(prev => ({ ...prev, [roll]: status }))
  }

  function handleSubmit() {
    const unmarked = STUDENTS.filter(s => !attendance[s.roll])
    if (unmarked.length > 0) {
      alert(`${unmarked.length} students not marked. Please mark all students.`)
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex">
        <FacultySidebar />
        <div className="ml-56 flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center
                            justify-center mx-auto mb-4">
              <CheckCircle2 size={32} className="text-brand-green" />
            </div>
            <h2 className="font-sora font-bold text-xl text-gray-900 mb-2">
              Attendance Submitted!
            </h2>
            <p className="text-gray-500 text-sm mb-2">
              Section {section} · DSA ·{' '}
              {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
            <div className="flex gap-4 justify-center text-sm mb-6">
              <span className="text-brand-green font-semibold">{counts.P} Present</span>
              <span className="text-red-500 font-semibold">{counts.A} Absent</span>
              {counts.L > 0 && <span className="text-yellow-600 font-semibold">{counts.L} Late</span>}
              {counts.E > 0 && <span className="text-brand-blue font-semibold">{counts.E} Excused</span>}
            </div>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => { setSubmitted(false); setAttendance({}) }}
                className="btn-outline px-5"
              >
                Mark Another
              </button>
              <button
                onClick={() => navigate('/dashboard/faculty')}
                className="btn-green px-5"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <FacultySidebar />
      <div className="ml-56 flex-1 flex flex-col">

        {/* Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/dashboard/faculty')}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-all
                         text-gray-400 hover:text-gray-700"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="font-sora font-bold text-base text-gray-900">
                Take Attendance
              </h1>
              <p className="text-xs text-gray-400">
                {new Date().toLocaleDateString('en-IN', {
                  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
                })}
              </p>
            </div>
          </div>
          <button
            onClick={handleSubmit}
            className="btn-green px-4 py-2 text-sm"
          >
            <Save size={15} /> Submit Attendance
          </button>
        </header>

        <main className="flex-1 p-6 space-y-5">

          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                Section
              </label>
              <select
                value={section}
                onChange={e => setSection(e.target.value)}
                className="input-field"
              >
                {['07','12','19','34','47','03','08','21'].map(s => (
                  <option key={s} value={s}>Section {s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                Subject
              </label>
              <select className="input-field">
                <option>DSA</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                Quick Mark All
              </label>
              <div className="flex gap-2">
                {['P', 'A', 'L'].map(s => (
                  <button
                    key={s}
                    onClick={() => markAll(s)}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all
                                 ${statusStyle[s].btn}`}
                  >
                    All {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4
                          flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm">
              <Users size={16} className="text-gray-400" />
              <span className="text-gray-500">Marked:</span>
              <span className="font-sora font-bold text-gray-900">
                {marked}/{total}
              </span>
            </div>
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-green rounded-full transition-all duration-300"
                style={{ width: `${(marked / total) * 100}%` }}
              />
            </div>
            <div className="flex items-center gap-3 text-xs">
              {counts.P > 0 && <span className="text-brand-green font-semibold">{counts.P} P</span>}
              {counts.A > 0 && <span className="text-red-500 font-semibold">{counts.A} A</span>}
              {counts.L > 0 && <span className="text-yellow-600 font-semibold">{counts.L} L</span>}
              {counts.E > 0 && <span className="text-brand-blue font-semibold">{counts.E} E</span>}
            </div>
          </div>

          {/* Student List */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            {STUDENTS.map((s, i) => {
              const curr = attendance[s.roll] || ''
              const sty  = statusStyle[curr]
              return (
                <div
                  key={s.roll}
                  className="flex items-center gap-4 px-5 py-3 border-b border-gray-50
                             last:border-0 hover:bg-gray-50 transition-all"
                >
                  <span className="text-xs text-gray-400 w-6 text-right flex-shrink-0">
                    {i + 1}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center
                                  font-bold text-xs flex-shrink-0
                                  ${curr ? sty.btn : 'bg-gray-100 text-gray-500 border border-gray-200'}`}
                  >
                    {curr || '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{s.name}</p>
                    <p className="text-xs text-gray-400 font-mono">{s.roll}</p>
                  </div>
                  <div className="flex gap-1.5">
                    {STATUS_OPTIONS.map(opt => (
                      <button
                        key={opt}
                        onClick={() => mark(s.roll, opt)}
                        className={`w-9 h-9 rounded-xl border text-xs font-bold transition-all
                                     ${curr === opt
                                       ? statusStyle[opt].btn + ' shadow-sm'
                                       : 'bg-gray-50 border-gray-200 text-gray-400 hover:border-gray-300'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

        </main>
      </div>
    </div>
  )
}