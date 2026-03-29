import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'
import {
  ArrowLeft, ChevronLeft, ChevronRight,
  Clock, BookOpen, Calendar as CalIcon, CheckCircle2
} from 'lucide-react'

// ── Constants ──────────────────────────────────────

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const DAYS_FULL  = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const MONTHS     = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
]
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17]

// ── Event config ───────────────────────────────────

const EVENT_CONFIG = {
  class: {
    color: 'bg-brand-bluelight border-brand-blue  text-brand-blue',
    dot:   'bg-brand-blue',
    label: 'Class',
  },
  exam: {
    color: 'bg-red-50 border-red-300 text-red-600',
    dot:   'bg-red-500',
    label: 'Exam',
  },
  assignment: {
    color: 'bg-yellow-50 border-yellow-300 text-yellow-700',
    dot:   'bg-yellow-400',
    label: 'Assignment',
  },
  event: {
    color: 'bg-green-50 border-green-300 text-brand-green',
    dot:   'bg-brand-green',
    label: 'Event',
  },
  holiday: {
    color: 'bg-gray-100 border-gray-300 text-gray-600',
    dot:   'bg-gray-400',
    label: 'Holiday',
  },
}

// ── Mock Events ────────────────────────────────────

const ALL_EVENTS = [
  // Classes
  { id:1,  type:'class',      title:'DSA — Room 301',         date:'2025-03-17', start:9,  end:10, teacher:'Dr. Sharma'   },
  { id:2,  type:'class',      title:'Operating Systems',      date:'2025-03-17', start:11, end:12, teacher:'Prof. Mishra' },
  { id:3,  type:'class',      title:'DBMS — Room 204',        date:'2025-03-17', start:14, end:15, teacher:'Dr. Nanda'    },
  { id:4,  type:'class',      title:'DSA — Room 301',         date:'2025-03-19', start:9,  end:10, teacher:'Dr. Sharma'   },
  { id:5,  type:'class',      title:'Computer Networks',      date:'2025-03-19', start:11, end:12, teacher:'Dr. Rao'      },
  { id:6,  type:'class',      title:'Web Technologies',       date:'2025-03-19', start:14, end:15, teacher:'Ms. Priya'    },
  { id:7,  type:'class',      title:'DSA — Room 301',         date:'2025-03-21', start:9,  end:10, teacher:'Dr. Sharma'   },
  { id:8,  type:'class',      title:'TOC — Room 105',         date:'2025-03-21', start:11, end:12, teacher:'Prof. Singh'  },
  { id:9,  type:'class',      title:'DSA Extra — Room 301',   date:'2025-03-20', start:15, end:16, teacher:'Dr. Sharma'   },
  { id:10, type:'class',      title:'DBMS Lab',               date:'2025-03-18', start:14, end:16, teacher:'Dr. Nanda'    },
  // Assignments
  { id:11, type:'assignment', title:'CN Assignment Due',      date:'2025-03-19', start:23, end:24  },
  { id:12, type:'assignment', title:'OOPS Assignment 3 Due',  date:'2025-03-22', start:23, end:24  },
  { id:13, type:'assignment', title:'DSA Assignment 4 Due',   date:'2025-04-05', start:23, end:24  },
  // Exams
  { id:14, type:'exam',       title:'Mid-Semester Exam Week', date:'2025-03-28', start:9,  end:17  },
  { id:15, type:'exam',       title:'Mid-Sem — DSA',          date:'2025-03-28', start:9,  end:12  },
  { id:16, type:'exam',       title:'Mid-Sem — OS',           date:'2025-03-29', start:9,  end:12  },
  { id:17, type:'exam',       title:'Mid-Sem — DBMS',         date:'2025-03-31', start:9,  end:12  },
  // Events
  { id:18, type:'event',      title:'Tech Fest — Kiitfest',   date:'2025-03-22', start:9,  end:17  },
  { id:19, type:'event',      title:'Kiitfest Day 2',         date:'2025-03-23', start:9,  end:17  },
  { id:20, type:'event',      title:'Kiitfest Day 3',         date:'2025-03-24', start:9,  end:17  },
  // Holidays
  { id:21, type:'holiday',    title:'Holi — No Classes',      date:'2025-03-25', start:0,  end:24  },
]

// ── Helpers ────────────────────────────────────────

function formatDate(date) {
  return (
    `${date.getFullYear()}-` +
    `${String(date.getMonth() + 1).padStart(2, '0')}-` +
    `${String(date.getDate()).padStart(2, '0')}`
  )
}

function getEventsForDate(dateStr) {
  return ALL_EVENTS.filter(e => e.date === dateStr)
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

function hourLabel(h) {
  if (h === 12) return '12 PM'
  if (h > 12)  return `${h - 12} PM`
  return `${h} AM`
}

function getWeekDays(anchor) {
  const d   = new Date(anchor)
  const day = d.getDay()
  return Array.from({ length: 7 }, (_, i) => {
    const nd = new Date(d)
    nd.setDate(d.getDate() - day + i)
    return nd
  })
}

// ── Sub-components ─────────────────────────────────

function EventPill({ event, onClick }) {
  const cfg = EVENT_CONFIG[event.type]
  return (
    <button
      onClick={e => { e.stopPropagation(); onClick(event) }}
      className={`w-full text-left text-[10px] font-semibold px-1.5 py-0.5
                   rounded border truncate transition-all hover:opacity-80
                   ${cfg.color}`}
    >
      {event.title}
    </button>
  )
}

function EventModal({ event, onClose }) {
  const cfg = EVENT_CONFIG[event.type]
  return (
    <div
      className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50
                  flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${cfg.color}`}>
            {cfg.label}
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 transition-all"
          >
            ✕
          </button>
        </div>
        <h3 className="font-sora font-bold text-lg text-gray-900 mb-3">{event.title}</h3>
        <div className="space-y-2.5 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <CalIcon size={14} className="text-gray-400 flex-shrink-0" />
            <span>
              {new Date(event.date + 'T12:00:00').toLocaleDateString('en-IN', {
                weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
              })}
            </span>
          </div>
          {event.start < 23 && (
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-gray-400 flex-shrink-0" />
              <span>
                {hourLabel(event.start)} → {hourLabel(event.end)}
              </span>
            </div>
          )}
          {event.teacher && (
            <div className="flex items-center gap-2">
              <BookOpen size={14} className="text-gray-400 flex-shrink-0" />
              <span>{event.teacher}</span>
            </div>
          )}
        </div>
        <button
          onClick={onClose}
          className="mt-5 w-full btn-primary justify-center"
        >
          Close
        </button>
      </div>
    </div>
  )
}

// ── Main Component ─────────────────────────────────

export default function Calendar() {
  const navigate  = useNavigate()
  const today     = new Date()

  const [view,     setView]     = useState('month')
  const [curYear,  setCurYear]  = useState(today.getFullYear())
  const [curMonth, setCurMonth] = useState(today.getMonth())
  const [curWeek,  setCurWeek]  = useState(today)
  const [curDay,   setCurDay]   = useState(today)
  const [selected, setSelected] = useState(null)
  const [filters,  setFilters]  = useState({
    class: true, exam: true, assignment: true, event: true, holiday: true,
  })

  function toggleFilter(type) {
    setFilters(p => ({ ...p, [type]: !p[type] }))
  }

  function filteredEvents(dateStr) {
    return getEventsForDate(dateStr).filter(e => filters[e.type])
  }

  // ── Month navigation ──────────────────────────────

  function prevMonth() {
    if (curMonth === 0) { setCurMonth(11); setCurYear(y => y - 1) }
    else setCurMonth(m => m - 1)
  }
  function nextMonth() {
    if (curMonth === 11) { setCurMonth(0); setCurYear(y => y + 1) }
    else setCurMonth(m => m + 1)
  }

  // ── Week navigation ───────────────────────────────

  function prevWeek() {
    const d = new Date(curWeek); d.setDate(d.getDate() - 7); setCurWeek(d)
  }
  function nextWeek() {
    const d = new Date(curWeek); d.setDate(d.getDate() + 7); setCurWeek(d)
  }

  // ── Day navigation ────────────────────────────────

  function prevDay() {
    const d = new Date(curDay); d.setDate(d.getDate() - 1); setCurDay(d)
  }
  function nextDay() {
    const d = new Date(curDay); d.setDate(d.getDate() + 1); setCurDay(d)
  }

  // ── Computed ──────────────────────────────────────

  const weekDays    = getWeekDays(curWeek)
  const daysInMonth = getDaysInMonth(curYear, curMonth)
  const firstDay    = getFirstDayOfMonth(curYear, curMonth)
  const totalCells  = Math.ceil((firstDay + daysInMonth) / 7) * 7
  const calCells    = Array.from({ length: totalCells }, (_, i) => {
    const d = i - firstDay + 1
    return (d < 1 || d > daysInMonth) ? null : d
  })

  // Upcoming events (next 14 days)
  const upcoming = []
  for (let i = 0; i <= 14; i++) {
    const d = new Date(today); d.setDate(d.getDate() + i)
    filteredEvents(formatDate(d)).forEach(e =>
      upcoming.push({ ...e, dateObj: d })
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <StudentSidebar />

      <div className="ml-56 flex-1 flex flex-col min-h-screen">

        {/* ── Top Bar ── */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/dashboard/student')}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-all
                         text-gray-400 hover:text-gray-700"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="font-sora font-bold text-base text-gray-900">
                College Calendar
              </h1>
              <p className="text-xs text-gray-400">
                Section 7 · CSE 3rd Year · Session 2025–26
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View switcher */}
            <div className="flex bg-gray-100 rounded-xl p-1">
              {['month', 'week', 'day'].map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all
                               ${view === v
                                 ? 'bg-white text-gray-900 shadow-sm'
                                 : 'text-gray-400 hover:text-gray-600'}`}
                >
                  {v}
                </button>
              ))}
            </div>
            {/* Today button */}
            <button
              onClick={() => {
                setCurYear(today.getFullYear())
                setCurMonth(today.getMonth())
                setCurWeek(today)
                setCurDay(today)
              }}
              className="text-xs font-semibold text-brand-blue border border-blue-100
                         bg-brand-bluelight px-3 py-1.5 rounded-xl
                         hover:bg-blue-100 transition-all"
            >
              Today
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 flex gap-5 overflow-hidden">

          {/* ── SIDEBAR ── */}
          <div className="w-64 flex-shrink-0 space-y-4">

            {/* Today */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4
                            shadow-sm text-center">
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                {MONTHS[today.getMonth()]} {today.getFullYear()}
              </p>
              <p className="font-sora font-extrabold text-5xl text-brand-blue">
                {today.getDate()}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {DAYS_FULL[today.getDay()]}
              </p>
            </div>

            {/* Filters */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 uppercase
                            tracking-wider mb-3">
                Filter Events
              </p>
              <div className="space-y-2">
                {Object.entries(EVENT_CONFIG).map(([type, cfg]) => (
                  <button
                    key={type}
                    onClick={() => toggleFilter(type)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl
                                 border transition-all text-sm
                                 ${filters[type]
                                   ? 'border-gray-200 bg-gray-50'
                                   : 'border-gray-100 bg-white opacity-40'}`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
                    <span className="font-medium text-gray-700 flex-1 text-left">
                      {cfg.label}
                    </span>
                    {filters[type]
                      ? <CheckCircle2 size={12} className="text-brand-green" />
                      : <span className="w-3 h-3 rounded-full border-2 border-gray-300" />
                    }
                  </button>
                ))}
              </div>
            </div>

            {/* Upcoming */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 uppercase
                            tracking-wider mb-3">
                Upcoming (14 days)
              </p>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {upcoming.length === 0 && (
                  <p className="text-xs text-gray-400 text-center py-4">
                    No upcoming events
                  </p>
                )}
                {upcoming.slice(0, 12).map((e, i) => {
                  const cfg = EVENT_CONFIG[e.type]
                  return (
                    <button
                      key={i}
                      onClick={() => setSelected(e)}
                      className="w-full flex items-start gap-2.5 text-left
                                 hover:bg-gray-50 rounded-xl p-1.5 transition-all"
                    >
                      <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${cfg.dot}`} />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-gray-800 truncate">
                          {e.title}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-0.5">
                          {e.dateObj.toLocaleDateString('en-IN', {
                            weekday: 'short', day: 'numeric', month: 'short',
                          })}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

          </div>

          {/* ── MAIN CALENDAR ── */}
          <div className="flex-1 bg-white border border-gray-100 rounded-2xl
                          shadow-sm overflow-hidden flex flex-col min-w-0">

            {/* ════ MONTH VIEW ════ */}
            {view === 'month' && (
              <>
                <div className="flex items-center justify-between px-5 py-3
                                border-b border-gray-100">
                  <button onClick={prevMonth}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-all text-gray-500">
                    <ChevronLeft size={18} />
                  </button>
                  <h2 className="font-sora font-bold text-base text-gray-900">
                    {MONTHS[curMonth]} {curYear}
                  </h2>
                  <button onClick={nextMonth}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-all text-gray-500">
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Day headers */}
                <div className="grid grid-cols-7 border-b border-gray-100">
                  {DAYS_SHORT.map(d => (
                    <div key={d}
                      className="text-center text-xs font-semibold text-gray-400
                                 uppercase tracking-wider py-2">
                      {d}
                    </div>
                  ))}
                </div>

                {/* Cells */}
                <div className="flex-1 grid grid-cols-7 auto-rows-fr overflow-y-auto">
                  {calCells.map((dayNum, idx) => {
                    if (!dayNum) {
                      return (
                        <div key={idx}
                          className="border-r border-b border-gray-50 bg-gray-50/50" />
                      )
                    }
                    const dateStr = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`
                    const evs     = filteredEvents(dateStr)
                    const isToday = (
                      dayNum === today.getDate() &&
                      curMonth === today.getMonth() &&
                      curYear  === today.getFullYear()
                    )
                    const isSun = idx % 7 === 0
                    return (
                      <div key={idx}
                        className={`border-r border-b border-gray-100 p-1.5
                                     min-h-[80px] hover:bg-gray-50 transition-all
                                     cursor-pointer
                                     ${isSun ? 'bg-gray-50/50' : ''}`}
                        onClick={() => {
                          const d = new Date(curYear, curMonth, dayNum)
                          setCurDay(d); setView('day')
                        }}
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center
                                          text-xs font-semibold mb-1 mx-auto
                                          ${isToday
                                            ? 'bg-brand-blue text-white'
                                            : isSun
                                            ? 'text-gray-400'
                                            : 'text-gray-700'}`}>
                          {dayNum}
                        </div>
                        <div className="space-y-0.5">
                          {evs.slice(0, 2).map(e => (
                            <EventPill key={e.id} event={e} onClick={setSelected} />
                          ))}
                          {evs.length > 2 && (
                            <p className="text-[9px] text-gray-400 text-center font-semibold">
                              +{evs.length - 2} more
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </>
            )}

            {/* ════ WEEK VIEW ════ */}
            {view === 'week' && (
              <>
                <div className="flex items-center justify-between px-5 py-3
                                border-b border-gray-100">
                  <button onClick={prevWeek}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-all text-gray-500">
                    <ChevronLeft size={18} />
                  </button>
                  <h2 className="font-sora font-bold text-sm text-gray-900">
                    {weekDays[0].toLocaleDateString('en-IN', { day:'numeric', month:'short' })}
                    {' — '}
                    {weekDays[6].toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}
                  </h2>
                  <button onClick={nextWeek}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-all text-gray-500">
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-auto">
                  <div className="grid" style={{ gridTemplateColumns: '52px repeat(7, 1fr)' }}>

                    {/* Corner */}
                    <div className="border-b border-r border-gray-100 sticky top-0 bg-white z-10" />

                    {/* Day headers */}
                    {weekDays.map((d, i) => {
                      const isToday = formatDate(d) === formatDate(today)
                      return (
                        <div key={i}
                          className={`border-b border-r border-gray-100 py-2 text-center
                                       sticky top-0 z-10 cursor-pointer hover:bg-gray-50
                                       ${isToday ? 'bg-brand-bluelight' : 'bg-white'}`}
                          onClick={() => { setCurDay(d); setView('day') }}
                        >
                          <p className="text-[10px] text-gray-400 uppercase font-semibold">
                            {DAYS_SHORT[d.getDay()]}
                          </p>
                          <p className={`font-sora font-bold text-base mt-0.5
                                          ${isToday ? 'text-brand-blue' : 'text-gray-800'}`}>
                            {d.getDate()}
                          </p>
                        </div>
                      )
                    })}

                    {/* Time rows */}
                    {HOURS.map(h => (
                      <>
                        <div key={`t-${h}`}
                          className="border-b border-r border-gray-50 px-1 py-1
                                     text-[10px] text-gray-400 text-right font-mono">
                          {hourLabel(h)}
                        </div>
                        {weekDays.map((d, di) => {
                          const dateStr = formatDate(d)
                          const evs     = filteredEvents(dateStr).filter(e => e.start === h)
                          const isToday = dateStr === formatDate(today)
                          return (
                            <div key={`${h}-${di}`}
                              className={`border-b border-r border-gray-50 p-0.5 min-h-[52px]
                                           ${isToday ? 'bg-blue-50/30' : ''}`}>
                              {evs.map(e => (
                                <button key={e.id}
                                  onClick={() => setSelected(e)}
                                  className={`w-full text-left text-[10px] font-semibold
                                               px-1.5 py-1 rounded border truncate mb-0.5
                                               transition-all hover:opacity-80
                                               ${EVENT_CONFIG[e.type].color}`}>
                                  {e.title}
                                </button>
                              ))}
                            </div>
                          )
                        })}
                      </>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* ════ DAY VIEW ════ */}
            {view === 'day' && (
              <>
                <div className="flex items-center justify-between px-5 py-3
                                border-b border-gray-100">
                  <button onClick={prevDay}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-all text-gray-500">
                    <ChevronLeft size={18} />
                  </button>
                  <div className="text-center">
                    <h2 className="font-sora font-bold text-base text-gray-900">
                      {DAYS_FULL[curDay.getDay()]}, {curDay.getDate()}{' '}
                      {MONTHS[curDay.getMonth()]} {curDay.getFullYear()}
                    </h2>
                    {formatDate(curDay) === formatDate(today) && (
                      <span className="text-xs text-brand-blue font-semibold">Today</span>
                    )}
                  </div>
                  <button onClick={nextDay}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-all text-gray-500">
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5">
                  {(() => {
                    const dateStr   = formatDate(curDay)
                    const dayEvs    = filteredEvents(dateStr)
                    const allDay    = dayEvs.filter(e => e.start === 0 || e.end - e.start >= 8)
                    const timed     = dayEvs.filter(e => e.start > 0 && e.end - e.start < 8)

                    return (
                      <div className="space-y-5">

                        {/* All-day */}
                        {allDay.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase
                                          tracking-wider mb-2">All Day</p>
                            <div className="space-y-2">
                              {allDay.map(e => {
                                const cfg = EVENT_CONFIG[e.type]
                                return (
                                  <button key={e.id}
                                    onClick={() => setSelected(e)}
                                    className={`w-full text-left px-4 py-3 rounded-xl border
                                                 font-semibold text-sm transition-all
                                                 hover:opacity-80 ${cfg.color}`}>
                                    {e.title}
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        )}

                        {/* Timed */}
                        <div>
                          {timed.length === 0 && allDay.length === 0 && (
                            <div className="text-center py-20">
                              <CalIcon size={36} className="text-gray-200 mx-auto mb-3" />
                              <p className="text-gray-400 text-sm">No events today</p>
                              <p className="text-gray-300 text-xs mt-1">
                                Enjoy your free day!
                              </p>
                            </div>
                          )}
                          {timed.length === 0 && allDay.length > 0 && (
                            <p className="text-sm text-gray-400 text-center py-4">
                              No timed classes today
                            </p>
                          )}
                          {timed.length > 0 && (
                            <>
                              <p className="text-xs font-semibold text-gray-400 uppercase
                                            tracking-wider mb-3">
                                Schedule
                              </p>
                              <div className="space-y-3">
                                {timed
                                  .sort((a, b) => a.start - b.start)
                                  .map(e => {
                                    const cfg = EVENT_CONFIG[e.type]
                                    return (
                                      <button key={e.id}
                                        onClick={() => setSelected(e)}
                                        className={`w-full text-left flex gap-4 p-4
                                                     rounded-2xl border transition-all
                                                     hover:shadow-sm ${cfg.color}`}>
                                        <div className="text-center min-w-[56px]">
                                          <p className="font-mono font-bold text-sm">
                                            {hourLabel(e.start)}
                                          </p>
                                          <p className="text-xs opacity-60 mt-0.5">
                                            {hourLabel(e.end)}
                                          </p>
                                        </div>
                                        <div className={`w-0.5 self-stretch rounded-full ${cfg.dot}`} />
                                        <div className="flex-1 min-w-0">
                                          <p className="font-sora font-semibold text-sm">
                                            {e.title}
                                          </p>
                                          {e.teacher && (
                                            <p className="text-xs opacity-70 mt-0.5
                                                           flex items-center gap-1">
                                              <BookOpen size={10} /> {e.teacher}
                                            </p>
                                          )}
                                          <p className="text-xs opacity-60 mt-0.5">
                                            {e.end - e.start}{' '}
                                            hour{e.end - e.start > 1 ? 's' : ''}
                                          </p>
                                        </div>
                                      </button>
                                    )
                                  })}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )
                  })()}
                </div>
              </>
            )}

          </div>
        </main>
      </div>

      {/* Event Detail Modal */}
      {selected && (
        <EventModal event={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}