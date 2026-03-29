import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'
import {
  ArrowLeft, Search, Send, Paperclip, Mic,
  CheckCheck, Circle, X, Pin, VolumeX,
  UserMinus, MoreVertical, Users, MessageSquare,
  Globe, Link, Megaphone, ShieldAlert, Trash2,
  Bell, BellOff, BookOpen, UserCheck, Shield,
  AlertTriangle, Eye, Download, ChevronRight,
  Lock, Unlock, RefreshCw, FileText
} from 'lucide-react'

// ── Mock Data ──────────────────────────────────────

const BATCH_GROUPS = [
  {
    id:'batch-23', type:'broadcast', name:'Batch 2023 — All Sections',
    batch:'23', year:'3rd Year', members:8150,
    initials:'23', color:'bg-brand-blue',
    lastMsg:'You: Mid-semester exam schedule released', time:'2h', unread:0,
  },
  {
    id:'batch-24', type:'broadcast', name:'Batch 2024 — All Sections',
    batch:'24', year:'2nd Year', members:8300,
    initials:'24', color:'bg-brand-green',
    lastMsg:'You: Section allocation window is now open', time:'1d', unread:0,
  },
  {
    id:'batch-25', type:'broadcast', name:'Batch 2025 — All Sections',
    batch:'25', year:'1st Year', members:8900,
    initials:'25', color:'bg-purple-500',
    lastMsg:'You: Welcome to KIIT! Check your section.', time:'3d', unread:0,
  },
  {
    id:'batch-22', type:'broadcast', name:'Batch 2022 — All Sections',
    batch:'22', year:'4th Year', members:7420,
    initials:'22', color:'bg-orange-500',
    lastMsg:'You: Final exam schedule posted', time:'5d', unread:0,
  },
]

const SECTION_GROUPS = [
  {
    id:'sec-23-07', type:'section', name:'Section 07 — Batch 2023',
    batch:'23', section:'07', members:98,
    initials:'S7', color:'bg-brand-blue',
    lastMsg:'Dr. Sharma: Extra class Thursday 3PM', time:'30m', unread:3,
    teachers:['Dr. Sharma','Prof. Mishra','Dr. Nanda','Dr. Rao','Prof. Singh','Ms. Priya'],
  },
  {
    id:'sec-23-12', type:'section', name:'Section 12 — Batch 2023',
    batch:'23', section:'12', members:95,
    initials:'S12', color:'bg-teal-500',
    lastMsg:'Student: When is the next test?', time:'1h', unread:1,
    teachers:['Dr. Sharma','Prof. Mishra','Dr. Nanda','Dr. Rao','Prof. Singh','Ms. Priya'],
  },
  {
    id:'sec-24-03', type:'section', name:'Section 03 — Batch 2024',
    batch:'24', section:'03', members:96,
    initials:'S3', color:'bg-brand-green',
    lastMsg:'Dr. Nanda: Lab cancelled tomorrow', time:'3h', unread:0,
    teachers:['Dr. Kumar','Prof. Rao','Dr. Joshi','Dr. Singh','Prof. Das','Ms. Sharma'],
  },
]

const SUBJECT_ROOMS = [
  {
    id:'room-23-07-dsa', type:'subject', name:'Section 07 — DSA',
    batch:'23', section:'07', subject:'DSA',
    teacher:'Dr. Sharma', members:98,
    initials:'DSA', color:'bg-brand-blue',
    lastMsg:'Rahul: Can you clarify time complexity?', time:'2m', unread:5,
  },
  {
    id:'room-23-07-os', type:'subject', name:'Section 07 — Operating Systems',
    batch:'23', section:'07', subject:'OS',
    teacher:'Prof. Mishra', members:98,
    initials:'OS', color:'bg-purple-500',
    lastMsg:'Prof. Mishra: Assignment due Friday', time:'1h', unread:0,
  },
  {
    id:'room-23-07-dbms', type:'subject', name:'Section 07 — DBMS',
    batch:'23', section:'07', subject:'DBMS',
    teacher:'Dr. Nanda', members:98,
    initials:'DB', color:'bg-brand-green',
    lastMsg:'Priya: Thank you sir!', time:'2h', unread:0,
  },
]

const DIRECT_CONTACTS = [
  {
    id:'dm-fac-1', type:'dm', name:'Dr. Sharma', role:'Faculty · DSA · Batch 23',
    initials:'DS', color:'bg-brand-green', online:true,
    lastMsg:'Will submit the marks sheet by tonight.', time:'15m', unread:1,
    github:'', linkedin:'', roleType:'faculty',
  },
  {
    id:'dm-fac-2', type:'dm', name:'Prof. Mishra', role:'Faculty · OS · Batch 23',
    initials:'PM', color:'bg-purple-500', online:false,
    lastMsg:'Lab exam rescheduled to next week.', time:'2h', unread:0,
    github:'', linkedin:'', roleType:'faculty',
  },
  {
    id:'dm-stu-1', type:'dm', name:'Piyush Pandey', role:'Student · Roll 23051438 · Sec 07',
    initials:'PP', color:'bg-brand-blue', online:true,
    lastMsg:'Sir, my section allocation has an issue.', time:'5m', unread:2,
    github:'https://github.com/piyushpandey', linkedin:'', roleType:'student',
    roll:'23051438', section:'07', batch:'23',
  },
  {
    id:'dm-admin-1', type:'dm', name:'HOD — CSE', role:'Head of Department',
    initials:'HD', color:'bg-gray-700', online:true,
    lastMsg:'Please send the defaulters list.', time:'1h', unread:0,
    github:'', linkedin:'', roleType:'hod',
  },
]

// ── Thread data ────────────────────────────────────

const INITIAL_THREADS = {
  'batch-23': [
    { id:1, from:'me', name:'Admin', text:'📢 Mid-semester examination schedule has been released. Check the Academic Calendar for dates and venues. All students must carry their ID cards.', time:'2h', pinned:true,  type:'announcement' },
    { id:2, from:'me', name:'Admin', text:'Reminder: Section allocation window closes in 2 hours. Students who have not selected their section must do so immediately.', time:'3h', pinned:false, type:'normal' },
  ],
  'batch-24': [
    { id:1, from:'me', name:'Admin', text:'📢 Section allocation window is now OPEN for Batch 2024. You have 48 hours to choose your section. Visit the Sections tab.', time:'1d', pinned:true, type:'announcement' },
  ],
  'batch-25': [
    { id:1, from:'me', name:'Admin', text:'📢 Welcome to KIIT University! Your section has been allocated. Please check the CampusCore dashboard for your section details, timetable, and group access.', time:'3d', pinned:true, type:'announcement' },
  ],
  'sec-23-07': [
    { id:1, from:'system', text:'Admin joined this group. Admin has full visibility and controls.', time:'Mar 1' },
    { id:2, from:'faculty', name:'Dr. Sharma', role:'Teacher · DSA', initials:'DS', color:'bg-brand-green', text:'Extra class scheduled for Thursday 3PM — Room 301. Attendance mandatory.', time:'9:00 AM', pinned:false },
    { id:3, from:'student', name:'Rahul M.', roll:'23051440', initials:'RM', text:'Thank you sir!', time:'9:05 AM', pinned:false },
    { id:4, from:'me', name:'Admin', text:'Reminder to all: Mid-semester exams begin March 28. Attendance below 75% will result in debarment.', time:'11:00 AM', pinned:true, type:'announcement' },
  ],
  'room-23-07-dsa': [
    { id:1, from:'faculty', name:'Dr. Sharma', role:'Teacher · DSA', initials:'DS', color:'bg-brand-green', text:'Assignment 4 on Dynamic Programming is now live. Due date: April 5. Check the Assignments tab.', time:'10:00 AM', pinned:true  },
    { id:2, from:'student', name:'Rahul M.', roll:'23051440', initials:'RM', text:'Sir, can you clarify the time complexity of Dijkstra\'s algorithm?', time:'2:34 PM', pinned:false },
    { id:3, from:'student', name:'Priya S.', roll:'23051441', initials:'PS', text:'Sir, will the extra class be recorded?', time:'3:00 PM', pinned:false },
  ],
  'dm-fac-1': [
    { id:1, from:'me',   text:'Dr. Sharma, please ensure Assignment 3 marks are submitted by end of week.', time:'Yesterday', status:'read' },
    { id:2, from:'them', text:'Yes, I will have them ready by Thursday evening.', time:'Yesterday', status:'read' },
    { id:3, from:'them', text:'Will submit the marks sheet by tonight.', time:'15m', status:'delivered' },
  ],
  'dm-stu-1': [
    { id:1, from:'them', text:'Sir, I selected Section 7 but the system shows Section 3. There seems to be an error.', time:'10m', status:'read' },
    { id:2, from:'them', text:'Sir, my section allocation has an issue. Please help.', time:'5m', status:'delivered' },
  ],
}

// ── Reusable Components ────────────────────────────

function ContextMenu({ x, y, msg, onPin, onDelete, onFlag, onClose }) {
  return (
    <div className="fixed z-50 bg-white border border-gray-100 rounded-2xl
                    shadow-xl py-2 w-52 overflow-hidden"
         style={{ left: x, top: y }}
         onMouseLeave={onClose}>
      <button onClick={onPin}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm
                   text-gray-700 hover:bg-gray-50 transition-all">
        <Pin size={14} className="text-brand-blue" />
        {msg.pinned ? 'Unpin Message' : 'Pin Message'}
      </button>
      <button onClick={onFlag}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm
                   text-yellow-600 hover:bg-yellow-50 transition-all">
        <AlertTriangle size={14} /> Flag for Review
      </button>
      <button onClick={onDelete}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm
                   text-red-500 hover:bg-red-50 transition-all">
        <Trash2 size={14} /> Delete Message
      </button>
      <div className="h-px bg-gray-100 mx-2 my-1" />
      <button onClick={onClose}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm
                   text-gray-400 hover:bg-gray-50 transition-all">
        <X size={14} /> Close
      </button>
    </div>
  )
}

function MemberMenu({ member, onMute, onRemove, onView, onClose }) {
  return (
    <div className="fixed z-50 bg-white border border-gray-100 rounded-2xl
                    shadow-xl py-2 w-56 overflow-hidden"
         style={{ right: 24, top: 200 }}>
      <div className="px-4 py-2 border-b border-gray-100">
        <p className="text-xs font-semibold text-gray-700">{member.name}</p>
        <p className="text-[10px] text-gray-400">
          {member.roll ? `Roll ${member.roll}` : member.role}
        </p>
      </div>
      <button onClick={onView}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm
                   text-gray-700 hover:bg-gray-50 transition-all">
        <Eye size={14} className="text-brand-blue" /> View Profile
      </button>
      <button onClick={onMute}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm
                   text-gray-700 hover:bg-gray-50 transition-all">
        <BellOff size={14} className="text-yellow-500" /> Mute Member
      </button>
      <button onClick={onRemove}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm
                   text-red-500 hover:bg-red-50 transition-all">
        <UserMinus size={14} /> Remove from Group
      </button>
      <div className="h-px bg-gray-100 mx-2 my-1" />
      <button onClick={onClose}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm
                   text-gray-400 hover:bg-gray-50 transition-all">
        <X size={14} /> Close
      </button>
    </div>
  )
}

function GroupInfoPanel({ group, onClose }) {
  const isSubject   = group.type === 'subject'
  const isBroadcast = group.type === 'broadcast'
  const isSection   = group.type === 'section'

  return (
    <div className="w-72 bg-white border-l border-gray-100 flex flex-col
                    flex-shrink-0 overflow-y-auto">
      <div className="flex items-center justify-between px-4 py-3
                      border-b border-gray-100">
        <p className="font-sora font-semibold text-sm text-gray-900">
          {isBroadcast ? 'Broadcast Info' : isSection ? 'Section Info' : 'Subject Room Info'}
        </p>
        <button onClick={onClose}
          className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 transition-all">
          <X size={15} />
        </button>
      </div>

      {/* Identity */}
      <div className="p-4 border-b border-gray-100 text-center">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center
                          font-bold text-xl text-white mx-auto mb-2 ${group.color}`}>
          {group.initials}
        </div>
        <p className="font-sora font-semibold text-gray-900 text-sm">{group.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">
          {group.members.toLocaleString()} members
        </p>
        {isSubject && (
          <p className="text-xs text-brand-green mt-0.5">Teacher: {group.teacher}</p>
        )}
      </div>

      {/* Admin Controls */}
      <div className="p-4 border-b border-gray-100">
        <p className="text-xs font-semibold text-gray-400 uppercase
                      tracking-wider mb-3">Admin Controls</p>
        <div className="space-y-2">
          {[
            { icon:Pin,         label:'View Pinned Messages',    color:'text-brand-blue'  },
            { icon:Lock,        label:'Lock Group (read-only)',  color:'text-yellow-500'  },
            { icon:Megaphone,   label:'Post Announcement',       color:'text-brand-green' },
            { icon:Eye,         label:'View All Members',        color:'text-purple-500'  },
            { icon:Download,    label:'Export Chat Log',         color:'text-gray-500'    },
            { icon:ShieldAlert, label:'Report Issue to Dean',    color:'text-red-500'     },
          ].map((item, i) => (
            <button key={i}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                         bg-gray-50 border border-gray-100 hover:border-gray-200
                         transition-all text-sm text-gray-700 text-left">
              <item.icon size={14} className={item.color} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      {!isBroadcast && (
        <div className="p-4 border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase
                        tracking-wider mb-3">Group Stats</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label:'Messages',  val:'1,247' },
              { label:'Pinned',    val:'3'     },
              { label:'Files',     val:'28'    },
              { label:'Members',   val:group.members },
            ].map(s => (
              <div key={s.label}
                className="bg-gray-50 rounded-xl p-2.5 text-center border border-gray-100">
                <p className="font-sora font-bold text-base text-gray-900">{s.val}</p>
                <p className="text-[10px] text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Members preview */}
      {!isBroadcast && (
        <div className="p-4 flex-1">
          <p className="text-xs font-semibold text-gray-400 uppercase
                        tracking-wider mb-3">
            Members ({group.members})
          </p>
          {/* Admin */}
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-blue-50
                          border border-blue-100 mb-1">
            <div className="w-7 h-7 rounded-lg bg-brand-blue text-white flex items-center
                            justify-center font-bold text-[10px]">AD</div>
            <div>
              <p className="text-xs font-semibold text-gray-800">Admin (You)</p>
              <p className="text-[10px] text-brand-blue">Super Admin · Full Access</p>
            </div>
          </div>
          {/* Teachers if section/subject */}
          {(isSection || isSubject) && (
            <>
              {(group.teachers || [group.teacher]).slice(0, 2).map((t, i) => (
                <div key={i} className="flex items-center gap-2.5 p-2 rounded-xl
                                         hover:bg-gray-50 transition-all mb-1">
                  <div className="w-7 h-7 rounded-lg bg-brand-green text-white flex items-center
                                  justify-center font-bold text-[10px]">
                    {t.split(' ').pop().substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">{t}</p>
                    <p className="text-[10px] text-brand-green">Teacher</p>
                  </div>
                </div>
              ))}
            </>
          )}
          {/* Students */}
          {[
            { init:'PP', name:'Piyush Pandey',  roll:'23051438' },
            { init:'RM', name:'Rahul Mehta',    roll:'23051440' },
            { init:'PS', name:'Priya Singh',    roll:'23051441' },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-2.5 p-2 rounded-xl
                                     hover:bg-gray-50 transition-all">
              <div className="w-7 h-7 rounded-lg bg-gray-100 text-gray-600 flex items-center
                              justify-center font-bold text-[10px]">
                {s.init}
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">{s.name}</p>
                <p className="text-[10px] text-gray-400 font-mono">{s.roll}</p>
              </div>
            </div>
          ))}
          <p className="text-xs text-center text-gray-400 pt-2">
            +{group.members - 3} more members
          </p>
        </div>
      )}
    </div>
  )
}

// ── Main Component ─────────────────────────────────

export default function AdminMessages() {
  const navigate = useNavigate()
  const [activeBatch,   setActiveBatch]   = useState('All')
  const [active,        setActive]        = useState(BATCH_GROUPS[0])
  const [tab,           setTab]           = useState('broadcast')
  const [search,        setSearch]        = useState('')
  const [msgInput,      setMsgInput]      = useState('')
  const [threads,       setThreads]       = useState(INITIAL_THREADS)
  const [showInfo,      setShowInfo]      = useState(false)
  const [showProfile,   setShowProfile]   = useState(false)
  const [contextMenu,   setContextMenu]   = useState(null)
  const [memberMenu,    setMemberMenu]    = useState(null)
  const [announcement,  setAnnouncement]  = useState(false)
  const [locked,        setLocked]        = useState({})
  const [flagged,       setFlagged]       = useState({})
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [active, threads])

  // ── Thread helpers ────────────────────────────────

  function getThread() {
    return threads[active.id] || []
  }

  function setThread(msgs) {
    setThreads(p => ({ ...p, [active.id]: msgs }))
  }

  function sendMessage() {
    if (!msgInput.trim()) return
    if (locked[active.id]) return
    const newMsg = {
      id:   Date.now(),
      from: 'me',
      name: 'Admin',
      text: msgInput.trim(),
      time: 'Just now',
      pinned: announcement,
      type: announcement ? 'announcement' : 'normal',
      status: 'sent',
    }
    setThread([...getThread(), newMsg])
    setMsgInput('')
    setAnnouncement(false)
  }

  function pinMessage(msgId) {
    setThread(getThread().map(m =>
      m.id === msgId ? { ...m, pinned: !m.pinned } : m
    ))
    setContextMenu(null)
  }

  function deleteMessage(msgId) {
    setThread(getThread().filter(m => m.id !== msgId))
    setContextMenu(null)
  }

  function flagMessage(msgId) {
    setFlagged(p => ({ ...p, [msgId]: true }))
    setContextMenu(null)
  }

  function handleRightClick(e, msg) {
    e.preventDefault()
    if (msg.from === 'system') return
    setContextMenu({ x: e.clientX, y: e.clientY, msg })
    setMemberMenu(null)
  }

  function toggleLock() {
    setLocked(p => ({ ...p, [active.id]: !p[active.id] }))
  }

  const thread     = getThread()
  const pinnedMsgs = thread.filter(m => m.pinned)
  const isDM       = active.type === 'dm'
  const isLocked   = locked[active.id]

  // ── Tab content ───────────────────────────────────

  const TABS = [
    { id:'broadcast', label:'Broadcasts',    icon:Megaphone,     data:BATCH_GROUPS    },
    { id:'sections',  label:'Sections',      icon:Users,         data:SECTION_GROUPS  },
    { id:'subjects',  label:'Subject Rooms', icon:BookOpen,      data:SUBJECT_ROOMS   },
    { id:'dms',       label:'Direct',        icon:MessageSquare, data:DIRECT_CONTACTS },
  ]

  const activeTabData = TABS.find(t => t.id === tab)?.data || []
  const filtered = activeTabData.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  const roleColors = {
    faculty: 'bg-brand-green',
    student: 'bg-brand-blue',
    hod:     'bg-gray-700',
    admin:   'bg-brand-blue',
  }

  // ── Sender color helper ───────────────────────────

  function senderBubble(from, item) {
    if (from === 'me')      return 'bg-brand-blue text-white'
    if (from === 'faculty') return item?.color || 'bg-brand-green text-white'
    if (from === 'system')  return ''
    return 'bg-gray-100 text-gray-600'
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar activeBatch={activeBatch} setActiveBatch={setActiveBatch} />

      {/* Dismiss overlays */}
      {(contextMenu || memberMenu) && (
        <div className="fixed inset-0 z-40"
             onClick={() => { setContextMenu(null); setMemberMenu(null) }} />
      )}

      <div className="ml-56 flex-1 flex h-screen overflow-hidden">

        {/* ── CONTACT LIST ── */}
        <div className="w-72 bg-white border-r border-gray-100 flex flex-col flex-shrink-0">

          {/* Header */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <button onClick={() => navigate('/dashboard/admin')}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400
                           hover:text-gray-700 transition-all">
                <ArrowLeft size={15} />
              </button>
              <h2 className="font-sora font-bold text-sm text-gray-900 flex-1">
                Admin Messages
              </h2>
              <span className="text-[10px] bg-brand-bluelight text-brand-blue
                               font-bold px-2 py-0.5 rounded-full">Full Access</span>
            </div>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search any group or contact..."
                className="input-field pl-8 py-2 text-sm" />
            </div>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-4 border-b border-gray-100 bg-gray-50">
            {TABS.map(t => (
              <button key={t.id}
                onClick={() => { setTab(t.id); setSearch('') }}
                className={`flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-semibold
                             transition-all border-b-2
                             ${tab === t.id
                               ? 'border-brand-blue text-brand-blue bg-white'
                               : 'border-transparent text-gray-400 hover:text-gray-600'}`}>
                <t.icon size={13} />
                {t.label}
              </button>
            ))}
          </div>

          {/* Contact items */}
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-8">No results found</p>
            )}
            {filtered.map(c => (
              <button key={c.id}
                onClick={() => {
                  setActive(c)
                  setShowInfo(false)
                  setShowProfile(false)
                  setMemberMenu(null)
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-all
                             text-left border-l-2 hover:bg-gray-50
                             ${active.id === c.id
                               ? 'border-brand-blue bg-brand-bluelight'
                               : 'border-transparent'}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                                  font-bold text-xs text-white flex-shrink-0 ${c.color}`}>
                  {c.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-800 truncate">{c.name}</p>
                    <span className="text-[10px] text-gray-400 ml-1 flex-shrink-0">{c.time}</span>
                  </div>
                  <p className="text-xs text-gray-400 truncate mt-0.5">{c.lastMsg}</p>
                </div>
                {(c.unread > 0) && (
                  <span className="w-5 h-5 bg-red-500 text-white text-[10px] font-bold
                                   rounded-full flex items-center justify-center flex-shrink-0">
                    {c.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ── CHAT PANEL ── */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

          {/* Header */}
          <div className="bg-white border-b border-gray-100 px-5 py-3
                          flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center
                                font-bold text-xs text-white flex-shrink-0 ${active.color}`}>
                {active.initials}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-sora font-semibold text-sm text-gray-900 truncate">
                    {active.name}
                  </p>
                  {/* Type badge */}
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0
                                     ${active.type === 'broadcast' ? 'bg-blue-100 text-brand-blue'    :
                                       active.type === 'section'   ? 'bg-green-100 text-brand-green'  :
                                       active.type === 'subject'   ? 'bg-purple-100 text-purple-600'  :
                                                                     'bg-gray-100 text-gray-600'      }`}>
                    {active.type === 'broadcast' ? 'Batch Broadcast' :
                     active.type === 'section'   ? 'Section Group'   :
                     active.type === 'subject'   ? 'Subject Room'    : 'Direct'}
                  </span>
                  {isLocked && (
                    <span className="text-[10px] bg-red-100 text-red-600 font-bold
                                     px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Lock size={8} /> Locked
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 truncate">
                  {active.members
                    ? `${active.members.toLocaleString()} members`
                    : active.role}
                </p>
              </div>
            </div>

            {/* Header actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {!isDM && (
                <>
                  <button onClick={toggleLock}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5
                                 rounded-xl border transition-all
                                 ${isLocked
                                   ? 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100'
                                   : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300'}`}>
                    {isLocked ? <><Unlock size={11}/> Unlock</> : <><Lock size={11}/> Lock</>}
                  </button>
                  <button
                    onClick={() => { setShowInfo(!showInfo); setShowProfile(false) }}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5
                                 rounded-xl border transition-all
                                 ${showInfo
                                   ? 'bg-brand-blue text-white border-brand-blue'
                                   : 'bg-brand-bluelight text-brand-blue border-blue-100 hover:bg-blue-100'}`}>
                    <Shield size={11} /> Admin Panel
                  </button>
                </>
              )}
              {isDM && (active.github || active.linkedin) && (
                <button onClick={() => setShowProfile(!showProfile)}
                  className="text-xs text-brand-blue border border-blue-100
                             bg-brand-bluelight px-3 py-1.5 rounded-xl
                             hover:bg-blue-100 transition-all">
                  Profile
                </button>
              )}
              {isDM && active.online !== undefined && (
                <div className="flex items-center gap-1.5 text-xs">
                  <Circle size={6}
                    className={active.online
                      ? 'fill-brand-green text-brand-green'
                      : 'fill-gray-400 text-gray-400'} />
                  <span className={active.online ? 'text-brand-green' : 'text-gray-400'}>
                    {active.online ? 'Online' : 'Offline'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* DM Profile Popup */}
          {showProfile && isDM && (
            <div className="bg-white border-b border-gray-100 px-5 py-4
                            flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center
                                font-bold text-sm text-white ${active.color}`}>
                {active.initials}
              </div>
              <div className="flex-1">
                <p className="font-sora font-bold text-gray-900">{active.name}</p>
                <p className="text-sm text-gray-500">{active.role}</p>
                <div className="flex gap-3 mt-2">
                  {active.github && (
                    <a href={active.github} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-gray-600
                                 hover:text-brand-blue transition-colors">
                      <Globe size={13} /> GitHub
                    </a>
                  )}
                  {active.linkedin && (
                    <a href={active.linkedin} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-gray-600
                                 hover:text-brand-blue transition-colors">
                      <Link size={13} /> LinkedIn
                    </a>
                  )}
                </div>
              </div>
              <button onClick={() => setShowProfile(false)}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400">
                <X size={16} />
              </button>
            </div>
          )}

          {/* Pinned bar */}
          {!isDM && pinnedMsgs.length > 0 && (
            <div className="bg-yellow-50 border-b border-yellow-100 px-5 py-2
                            flex items-center gap-3">
              <Pin size={13} className="text-yellow-600 flex-shrink-0" />
              <p className="text-xs text-yellow-700 flex-1 truncate">
                <strong>Pinned:</strong> {pinnedMsgs[pinnedMsgs.length - 1].text}
              </p>
              <span className="text-[10px] text-yellow-600 bg-yellow-100 px-2 py-0.5
                               rounded-full font-semibold flex-shrink-0">
                {pinnedMsgs.length} pinned
              </span>
            </div>
          )}

          {/* Announcement mode banner */}
          {announcement && !isDM && (
            <div className="bg-brand-bluelight border-b border-blue-100 px-5 py-2
                            flex items-center gap-3">
              <Megaphone size={13} className="text-brand-blue flex-shrink-0" />
              <p className="text-xs text-brand-blue flex-1">
                Announcement mode — message will be pinned and all members notified
              </p>
              <button onClick={() => setAnnouncement(false)}
                className="p-1 rounded text-brand-blue hover:bg-blue-100 transition-all">
                <X size={12} />
              </button>
            </div>
          )}

          {/* Locked banner */}
          {isLocked && !isDM && (
            <div className="bg-red-50 border-b border-red-100 px-5 py-2
                            flex items-center gap-3">
              <Lock size={13} className="text-red-500 flex-shrink-0" />
              <p className="text-xs text-red-600 flex-1">
                This group is locked — only admins can send messages
              </p>
              <button onClick={toggleLock}
                className="text-xs text-red-600 hover:underline">
                Unlock →
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
            {thread.map(msg => {

              // System message
              if (msg.from === 'system') {
                return (
                  <div key={msg.id} className="flex justify-center">
                    <span className="text-xs text-gray-400 bg-gray-100
                                     px-3 py-1 rounded-full">
                      {msg.text}
                    </span>
                  </div>
                )
              }

              // Admin (me)
              if (msg.from === 'me') {
                return (
                  <div key={msg.id} className="flex justify-end group"
                       onContextMenu={e => handleRightClick(e, msg)}>
                    <div className="max-w-sm flex flex-col items-end">
                      {msg.pinned && (
                        <div className="flex items-center gap-1 mb-1 mr-1">
                          <Pin size={9} className="text-yellow-500" />
                          <span className="text-[9px] text-yellow-600 font-semibold">
                            Pinned
                          </span>
                        </div>
                      )}
                      {msg.type === 'announcement' && (
                        <div className="flex items-center gap-1 mb-1 mr-1">
                          <Megaphone size={9} className="text-brand-blue" />
                          <span className="text-[9px] text-brand-blue font-semibold">
                            Announcement
                          </span>
                        </div>
                      )}
                      <div className={`px-4 py-3 rounded-2xl rounded-br-sm text-sm
                                        leading-relaxed relative group
                                        ${msg.pinned
                                          ? 'bg-yellow-400 text-yellow-900'
                                          : msg.type === 'announcement'
                                          ? 'bg-brand-blue text-white'
                                          : 'bg-brand-blue text-white'}`}>
                        {msg.text}
                        {/* Actions on hover */}
                        <button
                          onClick={e => { e.stopPropagation(); handleRightClick(e, msg) }}
                          className="absolute -left-7 top-1/2 -translate-y-1/2
                                     opacity-0 group-hover:opacity-100 transition-opacity
                                     p-1 rounded-lg hover:bg-gray-100">
                          <MoreVertical size={12} className="text-gray-400" />
                        </button>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-[10px] text-gray-400">{msg.time}</span>
                        {msg.status && (
                          <CheckCheck size={11}
                            className={msg.status === 'read'
                              ? 'text-brand-blue' : 'text-gray-400'} />
                        )}
                      </div>
                    </div>
                  </div>
                )
              }

              // Faculty messages
              if (msg.from === 'faculty') {
                return (
                  <div key={msg.id}
                    className="flex items-start gap-2.5 group"
                    onContextMenu={e => handleRightClick(e, msg)}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center
                                      font-bold text-[10px] text-white flex-shrink-0 mt-0.5
                                      ${msg.color || 'bg-brand-green'}`}>
                      {msg.initials}
                    </div>
                    <div className="flex-1 max-w-sm">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-gray-700">{msg.name}</span>
                        <span className="text-[10px] bg-green-100 text-green-700
                                         font-semibold px-1.5 py-0.5 rounded-full">
                          {msg.role}
                        </span>
                        <span className="text-[10px] text-gray-300">{msg.time}</span>
                        <button
                          onClick={e => { e.stopPropagation(); handleRightClick(e, msg) }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity
                                     p-0.5 rounded hover:bg-gray-100 ml-auto">
                          <MoreVertical size={11} className="text-gray-400" />
                        </button>
                      </div>
                      <div className={`bg-white border rounded-2xl rounded-bl-sm px-4 py-3
                                        text-sm text-gray-800 leading-relaxed
                                        ${flagged[msg.id] ? 'border-yellow-300 bg-yellow-50' : 'border-gray-100'}`}>
                        {flagged[msg.id] && (
                          <div className="flex items-center gap-1 mb-1">
                            <AlertTriangle size={10} className="text-yellow-500" />
                            <span className="text-[9px] text-yellow-600 font-semibold">Flagged for review</span>
                          </div>
                        )}
                        {msg.text}
                      </div>
                    </div>
                  </div>
                )
              }

              // Student messages
              if (msg.from === 'student') {
                return (
                  <div key={msg.id}
                    className="flex items-start gap-2.5 group"
                    onContextMenu={e => handleRightClick(e, msg)}>
                    <div className="w-8 h-8 rounded-xl bg-gray-100 text-gray-600 flex items-center
                                    justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                      {msg.initials}
                    </div>
                    <div className="flex-1 max-w-sm">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-gray-700">{msg.name}</span>
                        {msg.roll && (
                          <span className="text-[9px] text-gray-400 font-mono">{msg.roll}</span>
                        )}
                        <span className="text-[10px] text-gray-300">{msg.time}</span>
                        <button
                          onClick={() => setMemberMenu(
                            memberMenu?.id === msg.id ? null : { ...msg }
                          )}
                          className="opacity-0 group-hover:opacity-100 transition-opacity
                                     p-0.5 rounded hover:bg-gray-100 ml-auto">
                          <MoreVertical size={11} className="text-gray-400" />
                        </button>
                      </div>
                      <div className={`bg-white border rounded-2xl rounded-bl-sm px-4 py-3
                                        text-sm text-gray-800 leading-relaxed
                                        ${flagged[msg.id] ? 'border-yellow-300 bg-yellow-50' : 'border-gray-100'}`}>
                        {flagged[msg.id] && (
                          <div className="flex items-center gap-1 mb-1">
                            <AlertTriangle size={10} className="text-yellow-500" />
                            <span className="text-[9px] text-yellow-600 font-semibold">
                              Flagged for review
                            </span>
                          </div>
                        )}
                        {msg.text}
                      </div>
                    </div>
                  </div>
                )
              }

              // DM from them
              return (
                <div key={msg.id} className="flex items-start gap-2.5"
                     onContextMenu={e => handleRightClick(e, msg)}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center
                                    font-bold text-[10px] text-white flex-shrink-0 mt-0.5
                                    ${active.color}`}>
                    {active.initials}
                  </div>
                  <div className="max-w-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-gray-700">{active.name}</span>
                      <span className="text-[10px] text-gray-300">{msg.time}</span>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl
                                    rounded-bl-sm px-4 py-3 text-sm text-gray-800
                                    leading-relaxed">
                      {msg.text}
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <CheckCheck size={11}
                        className={msg.status === 'read' ? 'text-brand-blue' : 'text-gray-400'} />
                    </div>
                  </div>
                </div>
              )
            })}

            {thread.length === 0 && (
              <div className="flex flex-col items-center justify-center h-48 text-center">
                <MessageSquare size={28} className="text-gray-200 mb-2" />
                <p className="text-gray-400 text-sm">No messages yet</p>
                <p className="text-gray-300 text-xs mt-1">
                  Start the conversation or post an announcement
                </p>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* ── Input Bar ── */}
          <div className="bg-white border-t border-gray-100 px-4 py-3 flex-shrink-0">

            {/* Quick actions for groups */}
            {!isDM && (
              <div className="flex flex-wrap gap-2 mb-3">
                <button
                  onClick={() => setAnnouncement(!announcement)}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5
                               rounded-xl border transition-all
                               ${announcement
                                 ? 'bg-brand-blue text-white border-brand-blue'
                                 : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300'}`}>
                  <Megaphone size={11} />
                  {announcement ? 'Announcement ON' : 'Announcement'}
                </button>
                <button onClick={toggleLock}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5
                               rounded-xl border transition-all
                               ${isLocked
                                 ? 'bg-red-50 text-red-500 border-red-100'
                                 : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300'}`}>
                  {isLocked ? <><Unlock size={11}/> Unlock Group</> : <><Lock size={11}/> Lock Group</>}
                </button>
                <button
                  onClick={() => setShowInfo(!showInfo)}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5
                             rounded-xl border bg-gray-50 text-gray-500 border-gray-200
                             hover:border-gray-300 transition-all">
                  <Users size={11} /> Group Panel
                </button>
              </div>
            )}

            <div className={`flex items-center gap-3 bg-gray-50 border rounded-2xl px-4 py-2.5
                              ${isLocked ? 'opacity-60 border-red-200' : 'border-gray-200'}`}>
              <button className="text-gray-400 hover:text-brand-blue transition-colors flex-shrink-0">
                <Paperclip size={16} />
              </button>
              <button className="text-gray-400 hover:text-brand-blue transition-colors flex-shrink-0">
                <Mic size={16} />
              </button>
              <input
                value={msgInput}
                onChange={e => setMsgInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                disabled={isLocked}
                placeholder={
                  isLocked
                    ? 'Group is locked — unlock to send messages'
                    : announcement
                    ? 'Type announcement (auto-pinned)...'
                    : `Message ${active.name}...`
                }
                className="flex-1 bg-transparent text-sm text-gray-700
                           placeholder-gray-400 focus:outline-none disabled:cursor-not-allowed"
              />
              <button
                onClick={sendMessage}
                disabled={!msgInput.trim() || isLocked}
                className={`w-8 h-8 rounded-xl flex items-center justify-center
                             transition-all flex-shrink-0
                             ${msgInput.trim() && !isLocked
                               ? 'bg-brand-blue text-white hover:bg-brand-bluedark'
                               : 'bg-gray-200 text-gray-400'}`}>
                <Send size={14} />
              </button>
            </div>

            {!isDM && (
              <p className="text-[10px] text-gray-300 text-center mt-1.5">
                Right-click any message → pin, flag, or delete ·
                Hover member message → click ⋮ to manage
              </p>
            )}
          </div>
        </div>

        {/* ── Group Info Panel ── */}
        {showInfo && !isDM && (
          <GroupInfoPanel
            group={active}
            onClose={() => setShowInfo(false)}
          />
        )}
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          msg={contextMenu.msg}
          onPin={() => pinMessage(contextMenu.msg.id)}
          onDelete={() => deleteMessage(contextMenu.msg.id)}
          onFlag={() => flagMessage(contextMenu.msg.id)}
          onClose={() => setContextMenu(null)}
        />
      )}

      {/* Member Menu */}
      {memberMenu && (
        <MemberMenu
          member={memberMenu}
          onMute={() => setMemberMenu(null)}
          onRemove={() => {
            deleteMessage(memberMenu.id)
            setMemberMenu(null)
          }}
          onView={() => setMemberMenu(null)}
          onClose={() => setMemberMenu(null)}
        />
      )}
    </div>
  )
}