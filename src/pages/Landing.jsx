import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {
  Users, ArrowRightLeft, CheckSquare, MessageSquare,
  Calendar, BookOpen, Bell, Shield, ChevronRight,
  GraduationCap, Building2, UserCheck, Zap
} from 'lucide-react'

const stats = [
  { num: '32,000+', label: 'Students' },
  { num: '4', label: 'Active Batches' },
  { num: '330+', label: 'Sections' },
  { num: '6,000+', label: 'Subject Rooms' },
]

const features = [
  {
    icon: Users,
    color: 'blue',
    title: 'Section Allocation',
    desc: 'Live seat counts, queue-based conflict resolution, zero crashes. Choose your section in seconds.',
  },
  {
    icon: ArrowRightLeft,
    color: 'green',
    title: 'Section Swap Portal',
    desc: 'Generate a unique code, share with your partner, both confirm. Swap done in 30 seconds — no office visits.',
  },
  {
    icon: BookOpen,
    color: 'blue',
    title: 'Google Classroom Style Rooms',
    desc: 'Each subject has 3 sub-rooms: Official Channel, Assignments with marking, and open Discussion.',
  },
  {
    icon: CheckSquare,
    color: 'green',
    title: 'Attendance Tracker',
    desc: 'One-tap marking by teachers. Students see their own % per subject instantly with 75% warnings.',
  },
  {
    icon: Calendar,
    color: 'blue',
    title: 'College Calendar',
    desc: '4-layer calendar — college events, section tests, subject classes, assignments. All merged for you.',
  },
  {
    icon: MessageSquare,
    color: 'green',
    title: 'Direct Messaging',
    desc: 'DM your teacher, CR, Dean, or classmates. Text, voice notes, PDFs — no personal numbers needed.',
  },
]

const roles = [
  {
    icon: GraduationCap,
    title: 'Students',
    color: 'blue',
    points: ['Choose & swap sections', 'Submit assignments', 'Track attendance', 'Chat with teachers'],
    count: '32,000+ students'
  },
  {
    icon: Building2,
    title: 'Faculty',
    color: 'green',
    points: ['Take attendance', 'Create & grade assignments', 'Post announcements', 'Manage multiple sections'],
    count: 'All faculty members'
  },
  {
    icon: Shield,
    title: 'Admin',
    color: 'blue',
    points: ['Manage all batches', 'Control allocation windows', 'Export reports', 'Broadcast to all'],
    count: 'Multiple dept. admins'
  },
]

const modules = [
  { num: '01', title: 'Authentication', desc: 'Roll number auto-detects batch, branch, and year. Three separate login flows for students, faculty, and admin.' },
  { num: '02', title: 'Section Allocation', desc: 'Batch-specific allocation windows. Variable section limits per batch. Queue system handles 32,000 concurrent users.' },
  { num: '03', title: 'Subject Rooms', desc: 'Google Classroom-style rooms per subject per section. Official Channel + Assignments + Discussion — all auto-generated.' },
  { num: '04', title: 'Assignments & Marks', desc: 'Create, submit, grade, and view assignments. Full marks sheet exportable per semester.' },
  { num: '05', title: 'Attendance System', desc: 'Teacher marks per class. Student sees only their data. Dean sees all. Auto-warnings at 75% and 60%.' },
  { num: '06', title: 'Direct Messaging', desc: 'Secure in-platform DMs. Text, voice notes, file sharing between students, teachers, CRs, and admin.' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="pt-28 pb-20 px-6 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-brand-bluelight
                        rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-greenlight
                        rounded-full blur-3xl opacity-60 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="green-tag mb-5">
              🎓 Now Live — Semester 2025
            </div>
            <h1 className="font-sora font-extrabold text-5xl md:text-6xl text-gray-900
                           leading-tight mb-6">
              The Academic OS<br />
              <span className="text-brand-blue">KIIT Deserves</span>
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
              One platform for 32,000+ students across 4 batches. Section allocation,
              group communication, assignments, attendance, and direct messaging —
              no crashes, no chaos, no WhatsApp groups.
            </p>
            <div className="flex gap-3 flex-wrap mb-10">
              <button onClick={() => navigate('/login')} className="btn-primary text-base px-6 py-3">
                Get Your Section
                <ChevronRight size={16} />
              </button>
              <button className="btn-outline text-base px-6 py-3">
                View Demo →
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              {stats.map(s => (
                <div key={s.label}
                     className="bg-white border border-gray-100 rounded-2xl p-4
                                shadow-sm text-center">
                  <div className="font-sora font-bold text-xl text-gray-900">{s.num}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual — Dashboard Preview */}
          <div className="hidden md:block">
            <div className="bg-white border border-gray-100 rounded-3xl shadow-2xl
                            overflow-hidden">
              {/* Browser bar */}
              <div className="flex items-center gap-3 px-4 py-3
                              bg-gray-50 border-b border-gray-100">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-white border border-gray-200 rounded-lg
                                px-3 py-1 text-xs text-gray-400 font-mono text-center">
                  campuscore.kiit.ac.in/dashboard
                </div>
              </div>

              {/* Mock Dashboard */}
              <div className="flex">
                {/* Sidebar */}
                <div className="w-36 bg-gray-50 border-r border-gray-100 p-3">
                  <div className="text-xs font-semibold text-gray-400 px-2 mb-2">MAIN</div>
                  {['Dashboard', 'My Section', 'Groups', 'Calendar'].map((item, i) => (
                    <div key={item}
                         className={`flex items-center gap-2 px-2 py-2 rounded-lg
                                     text-xs mb-0.5 font-medium
                                     ${i === 0
                                       ? 'bg-brand-blue text-white'
                                       : 'text-gray-500 hover:bg-gray-100'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full
                                       ${i === 0 ? 'bg-white' : 'bg-gray-300'}`} />
                      {item}
                    </div>
                  ))}
                  <div className="text-xs font-semibold text-gray-400 px-2 mt-3 mb-2">ACADEMIC</div>
                  {['Attendance', 'Assignments'].map(item => (
                    <div key={item}
                         className="flex items-center gap-2 px-2 py-2 rounded-lg
                                    text-xs mb-0.5 font-medium text-gray-500 hover:bg-gray-100">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                      {item}
                    </div>
                  ))}
                </div>

                {/* Main content */}
                <div className="flex-1 p-4 bg-white">
                  <p className="font-sora font-semibold text-sm text-gray-800 mb-3">
                    Good morning, Piyush 👋
                  </p>
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    {[
                      { label: 'Section', val: 'Sec 7', color: 'blue' },
                      { label: 'Attendance', val: '82%', color: 'green' },
                      { label: 'Classes', val: '3 today', color: 'blue' },
                    ].map(c => (
                      <div key={c.label}
                           className={`rounded-xl p-2.5 border
                                       ${c.color === 'blue'
                                         ? 'bg-brand-bluelight border-blue-100'
                                         : 'bg-brand-greenlight border-green-100'}`}>
                        <div className={`text-xs font-bold
                                         ${c.color === 'blue'
                                           ? 'text-brand-blue'
                                           : 'text-brand-green'}`}>
                          {c.val}
                        </div>
                        <div className="text-gray-400 text-[10px]">{c.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs font-semibold text-gray-400 mb-2">
                    TODAY'S SCHEDULE
                  </div>
                  {[
                    { time: '9:00 AM', subj: 'DSA — Room 301', status: 'LIVE', color: 'green' },
                    { time: '11:00 AM', subj: 'Mathematics', status: 'NEXT', color: 'blue' },
                    { time: '2:00 PM', subj: 'Physics Lab', status: 'LATER', color: 'gray' },
                  ].map(c => (
                    <div key={c.time}
                         className="flex items-center gap-2 py-1.5 border-b
                                    border-gray-50 last:border-0">
                      <span className="text-[10px] font-mono text-gray-400 w-14">{c.time}</span>
                      <span className="text-xs text-gray-700 flex-1">{c.subj}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md
                                        ${c.color === 'green' ? 'bg-green-100 text-green-600'
                                          : c.color === 'blue' ? 'bg-blue-100 text-blue-600'
                                          : 'bg-gray-100 text-gray-500'}`}>
                        {c.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="section-tag mb-4">Platform Modules</div>
            <h2 className="font-sora font-bold text-4xl text-gray-900 mb-4">
              Everything in <span className="text-brand-green">One Place</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Built for KIIT's scale. Engineered to handle 32,000 concurrent
              users on allocation day without breaking a sweat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i}
                   className="bg-white border border-gray-100 rounded-2xl p-7
                              hover:border-blue-100 hover:shadow-md
                              transition-all duration-200 group cursor-pointer">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5
                                  ${f.color === 'blue'
                                    ? 'bg-brand-bluelight text-brand-blue'
                                    : 'bg-brand-greenlight text-brand-green'}`}>
                  <f.icon size={22} />
                </div>
                <h3 className="font-sora font-semibold text-gray-900 text-lg mb-2">
                  {f.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                <div className={`mt-4 text-sm font-medium flex items-center gap-1
                                  ${f.color === 'blue' ? 'text-brand-blue' : 'text-brand-green'}
                                  opacity-0 group-hover:opacity-100 transition-opacity`}>
                  Learn more <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROLES ── */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="section-tag mb-4">Who Uses CampusCore</div>
            <h2 className="font-sora font-bold text-4xl text-gray-900 mb-4">
              One Platform, <span className="text-brand-blue">Three Roles</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Every user gets a role-specific dashboard. One login, the right experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((r, i) => (
              <div key={i}
                   className={`rounded-2xl p-8 border-2 transition-all duration-200
                               ${r.color === 'blue'
                                 ? 'bg-brand-bluelight border-blue-100 hover:border-brand-blue'
                                 : 'bg-brand-greenlight border-green-100 hover:border-brand-green'}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5
                                  ${r.color === 'blue'
                                    ? 'bg-brand-blue text-white'
                                    : 'bg-brand-green text-white'}`}>
                  <r.icon size={26} />
                </div>
                <h3 className="font-sora font-bold text-xl text-gray-900 mb-3">{r.title}</h3>
                <ul className="space-y-2 mb-5">
                  {r.points.map(p => (
                    <li key={p} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0
                                        ${r.color === 'blue' ? 'bg-brand-blue' : 'bg-brand-green'}`} />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="text-xs font-medium text-gray-400 bg-white
                                 px-3 py-1 rounded-full border border-gray-100">
                  {r.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MODULES ── */}
      <section id="modules" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="green-tag mb-4">Build Phases</div>
            <h2 className="font-sora font-bold text-4xl text-gray-900 mb-4">
              How It's <span className="text-brand-green">Built</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {modules.map((m, i) => (
              <div key={i}
                   className="bg-white border border-gray-100 rounded-2xl p-6
                              hover:shadow-md transition-all duration-200">
                <div className="font-mono text-xs font-bold text-gray-300 mb-3">{m.num}</div>
                <h4 className="font-sora font-semibold text-gray-900 text-base mb-2">
                  {m.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-brand-blue to-brand-green
                        rounded-3xl p-12 text-center text-white">
          <Zap size={36} className="mx-auto mb-4 opacity-90" />
          <h2 className="font-sora font-bold text-3xl mb-3">
            Ready to fix the section chaos?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            No more crashed portals. No more WhatsApp groups.
            Log in and get your section in seconds.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="bg-white text-brand-blue font-sora font-bold
                       px-8 py-4 rounded-2xl text-base hover:bg-gray-50
                       transition-all inline-flex items-center gap-2"
          >
            Login to CampusCore <ChevronRight size={18} />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}