import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import FacultySidebar from '../../components/FacultySidebar'
import {
  ArrowLeft, Search, Send, Paperclip, Mic,
  CheckCheck, Circle, X, Pin, VolumeX,
  UserMinus, MoreVertical, Users, MessageSquare,
  BookOpen, Globe, Link, ChevronDown, Megaphone,
  ShieldAlert, Trash2, Bell, BellOff
} from 'lucide-react'

// ── Mock Data ──────────────────────────────────────

const SECTION_GROUPS = [
  {
    id:'grp-s7-dsa',  type:'group', name:'Section 07 — DSA',
    subject:'DSA', batch:'23', section:'07',
    members:98, initials:'S7', color:'bg-brand-green',
    lastMsg:'Rahul: Can you clarify the time complexity?', time:'2m', unread:5,
  },
  {
    id:'grp-s12-dsa', type:'group', name:'Section 12 — DSA',
    subject:'DSA', batch:'23', section:'12',
    members:95, initials:'S12', color:'bg-brand-blue',
    lastMsg:'Priya: Thank you sir!', time:'1h', unread:0,
  },
  {
    id:'grp-s19-dsa', type:'group', name:'Section 19 — DSA',
    subject:'DSA', batch:'23', section:'19',
    members:100, initials:'S19', color:'bg-purple-500',
    lastMsg:'You: Assignment 4 is now live.', time:'2h', unread:0,
  },
  {
    id:'grp-s3-dsa',  type:'group', name:'Section 03 — DSA',
    subject:'DSA', batch:'24', section:'03',
    members:96, initials:'S3', color:'bg-teal-500',
    lastMsg:'Aditya: When is the next test?', time:'3h', unread:2,
  },
]

const DIRECT_CONTACTS = [
  {
    id:'dm-1', type:'dm', name:'Piyush Pandey',  role:'Student · Section 07 · Roll 23051438',
    initials:'PP', color:'bg-brand-blue', online:true,
    lastMsg:'Sir, can I get an extension?', time:'10m', unread:1,
    github:'https://github.com/piyushpandey', linkedin:'',
    muted:false, roll:'23051438', section:'07',
  },
  {
    id:'dm-2', type:'dm', name:'Rahul Mehta',    role:'Student · Section 07 · Roll 23051440',
    initials:'RM', color:'bg-purple-500', online:false,
    lastMsg:'Thank you sir!', time:'1h', unread:0,
    github:'', linkedin:'https://linkedin.com/in/rahulmehta',
    muted:false, roll:'23051440', section:'07',
  },
  {
    id:'dm-3', type:'dm', name:'Admin — CSE Dept', role:'Department Administration',
    initials:'AD', color:'bg-gray-600', online:true,
    lastMsg:'Meeting scheduled for Friday 2PM', time:'3h', unread:0,
    github:'', linkedin:'', muted:false, roll:null, section:null,
  },
  {
    id:'dm-4', type:'dm', name:'Dr. Nanda',      role:'Faculty · DBMS',
    initials:'DN', color:'bg-brand-green', online:false,
    lastMsg:'Okay sure, let\'s sync tomorrow.', time:'1d', unread:0,
    github:'', linkedin:'', muted:false, roll:null, section:null,
  },
]

const GROUP_THREADS = {
  'grp-s7-dsa': [
    { id:1, from:'system',  name:'',            text:'Section 07 DSA group created. You are the teacher.', time:'Mar 1', pinned:false },
    { id:2, from:'student', name:'Rahul M.',     roll:'23051440', text:'Good morning sir! Will the extra class be recorded?', time:'9:05 AM', pinned:false, muted:false },
    { id:3, from:'me',      name:'Dr. Sharma',   text:'No recording. Please attend in person. Room 301 Thursday 3PM.', time:'9:10 AM', pinned:true  },
    { id:4, from:'student', name:'Priya S.',     roll:'23051441', text:'Sir, can you share the slides from today\'s class?', time:'11:20 AM', pinned:false, muted:false },
    { id:5, from:'me',      name:'Dr. Sharma',   text:'Slides have been uploaded to the Official Channel. Check there.', time:'11:25 AM', pinned:false },
    { id:6, from:'student', name:'Rahul M.',     roll:'23051440', text:'Can you clarify the time complexity of Dijkstra\'s algorithm?', time:'2:34 PM', pinned:false, muted:false },
  ],
  'grp-s12-dsa': [
    { id:1, from:'me',      name:'Dr. Sharma',   text:'Welcome to Section 12 DSA group. Check Official Channel for announcements.', time:'Mar 1', pinned:true },
    { id:2, from:'student', name:'Aditya K.',    roll:'23051442', text:'Thank you sir!', time:'Mar 1', pinned:false, muted:false },
    { id:3, from:'student', name:'Priya S.',     roll:'23051443', text:'Thank you sir!', time:'1h', pinned:false, muted:false },
  ],
  'grp-s3-dsa': [
    { id:1, from:'me',      name:'Dr. Sharma',   text:'Hello Section 03! I\'ll be your DSA teacher this semester.', time:'Mar 1', pinned:true  },
    { id:2, from:'student', name:'Aditya K.',    roll:'24051001', text:'When is the next internal test sir?', time:'3h', pinned:false, muted:false },
  ],
}

const DM_THREADS = {
  'dm-1': [
    { id:1, from:'them', text:'Good morning sir!', time:'9:00 AM', status:'read' },
    { id:2, from:'me',   text:'Good morning Piyush!', time:'9:02 AM', status:'read' },
    { id:3, from:'them', text:'Sir, I was unwell for the last 2 classes. Can I get an extension on Assignment 4?', time:'9:05 AM', status:'read' },
    { id:4, from:'me',   text:'Please submit a medical certificate to the CR and I\'ll mark those as excused. For the assignment, I\'ll give you a 2-day extension.', time:'9:10 AM', status:'read' },
    { id:5, from:'them', text:'Sir, can I get an extension for Assignment 4? I was having some issues.', time:'10m', status:'delivered' },
  ],
  'dm-2': [
    { id:1, from:'them', text:'Sir your class today was very helpful!', time:'5:00 PM', status:'read' },
    { id:2, from:'me',   text:'Thank you Rahul! Keep practicing.', time:'5:05 PM', status:'read' },
    { id:3, from:'them', text:'Thank you sir!', time:'1h', status:'read' },
  ],
  'dm-3': [
    { id:1, from:'them', text:'Dr. Sharma, please note that the faculty meeting has been rescheduled.', time:'10:00 AM', status:'read' },
    { id:2, from:'them', text:'Meeting scheduled for Friday 2PM in Conference Room B.', time:'3h', status:'delivered' },
  ],
}

// ── Context Menu ─────────────────────────────────

function ContextMenu({ x, y, msg, isGroup, onPin, onDelete, onClose }) {
  return (
    <div className="fixed z-50 bg-white border border-gray-100 rounded-2xl shadow-xl
                    py-2 w-48 overflow-hidden"
         style={{ left: x, top: y }}
         onMouseLeave={onClose}>
      <button onClick={onPin}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700
                   hover:bg-gray-50 transition-all">
        <Pin size={14} className="text-brand-blue" />
        {msg.pinned ? 'Unpin Message' : 'Pin Message'}
      </button>
      <button onClick={onDelete}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500
                   hover:bg-red-50 transition-all">
        <Trash2 size={14} />
        Delete Message
      </button>
      <div className="h-px bg-gray-100 mx-2 my-1" />
      <button onClick={onClose}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-400
                   hover:bg-gray-50 transition-all">
        <X size={14} /> Close
      </button>
    </div>
  )
}

// ── Student Action Menu (group context) ──────────

function StudentMenu({ student, onMute, onRemove, onClose }) {
  return (
    <div className="fixed z-50 bg-white border border-gray-100 rounded-2xl shadow-xl
                    py-2 w-52 overflow-hidden"
         style={{ right: 24, top: 160 }}>
      <div className="px-4 py-2 border-b border-gray-100">
        <p className="text-xs font-semibold text-gray-700">{student.name}</p>
        <p className="text-[10px] text-gray-400">{student.roll}</p>
      </div>
      <button onClick={onMute}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700
                   hover:bg-gray-50 transition-all">
        {student.muted
          ? <><Bell size={14} className="text-brand-green" /> Unmute Student</>
          : <><BellOff size={14} className="text-yellow-500" /> Mute Student</>}
      </button>
      <button onClick={onRemove}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500
                   hover:bg-red-50 transition-all">
        <UserMinus size={14} /> Remove from Group
      </button>
      <button onClick={onClose}
        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-400
                   hover:bg-gray-50 transition-all">
        <X size={14} /> Close
      </button>
    </div>
  )
}

// ── Group Info Panel ──────────────────────────────

function GroupInfoPanel({ group, onClose }) {
  return (
    <div className="w-72 bg-white border-l border-gray-100 flex flex-col flex-shrink-0
                    overflow-y-auto">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <p className="font-sora font-semibold text-sm text-gray-900">Group Info</p>
        <button onClick={onClose}
          className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 transition-all">
          <X size={15} />
        </button>
      </div>

      {/* Group identity */}
      <div className="p-4 border-b border-gray-100 text-center">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center
                          font-bold text-xl text-white mx-auto mb-2 ${group.color}`}>
          {group.initials}
        </div>
        <p className="font-sora font-semibold text-gray-900">{group.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">
          Batch 20{group.batch} · {group.members} students
        </p>
      </div>

      {/* Faculty controls */}
      <div className="p-4 border-b border-gray-100">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Faculty Controls
        </p>
        <div className="space-y-2">
          {[
            { icon:Pin,        label:'Pinned Messages',   color:'text-brand-blue'  },
            { icon:VolumeX,    label:'Muted Students',    color:'text-yellow-500'  },
            { icon:Megaphone,  label:'Post Announcement', color:'text-brand-green' },
            { icon:ShieldAlert,label:'Report to Admin',   color:'text-red-500'     },
          ].map((item, i) => (
            <button key={i}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                         bg-gray-50 border border-gray-100 hover:border-gray-200
                         transition-all text-sm text-gray-700">
              <item.icon size={14} className={item.color} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Members list */}
      <div className="p-4 flex-1">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Members ({group.members})
        </p>
        <div className="space-y-2">
          {/* Teacher (you) */}
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-green-50
                          border border-green-100">
            <div className="w-7 h-7 rounded-lg bg-brand-green text-white flex items-center
                            justify-center font-bold text-[10px]">DS</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-800">Dr. Sharma (You)</p>
              <p className="text-[10px] text-brand-green">Teacher · Admin</p>
            </div>
          </div>
          {/* Sample students */}
          {[
            { init:'PP', name:'Piyush Pandey',  roll:'23051438' },
            { init:'RM', name:'Rahul Mehta',    roll:'23051440' },
            { init:'PS', name:'Priya Singh',    roll:'23051441' },
            { init:'AK', name:'Aditya Kumar',   roll:'23051442' },
          ].map((s, i) => (
            <div key={i}
              className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-gray-50
                         transition-all">
              <div className="w-7 h-7 rounded-lg bg-brand-bluelight text-brand-blue
                              flex items-center justify-center font-bold text-[10px]">
                {s.init}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-800">{s.name}</p>
                <p className="text-[10px] text-gray-400 font-mono">{s.roll}</p>
              </div>
            </div>
          ))}
          <p className="text-xs text-center text-gray-400 pt-2">
            +{group.members - 4} more students
          </p>
        </div>
      </div>
    </div>
  )
}

// ── Main Component ────────────────────────────────

export default function FacultyMessages() {
  const navigate = useNavigate()

  const allContacts = [...SECTION_GROUPS, ...DIRECT_CONTACTS]

  const [active,       setActive]       = useState(allContacts[0])
  const [search,       setSearch]       = useState('')
  const [tab,          setTab]          = useState('groups')  // 'groups' | 'dms'
  const [msgInput,     setMsgInput]     = useState('')
  const [groupThreads, setGroupThreads] = useState(GROUP_THREADS)
  const [dmThreads,    setDmThreads]    = useState(DM_THREADS)
  const [showInfo,     setShowInfo]     = useState(false)
  const [showProfile,  setShowProfile]  = useState(false)
  const [contextMenu,  setContextMenu]  = useState(null)
  const [studentMenu,  setStudentMenu]  = useState(null)
  const [mutedStudents,setMutedStudents]= useState({})
  const [announcement, setAnnouncement] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [active, groupThreads, dmThreads])

  // ── Thread helpers ──────────────────────────────

  function getThread() {
    if (active.type === 'group') return groupThreads[active.id] || []
    return dmThreads[active.id] || []
  }

  function setThread(msgs) {
    if (active.type === 'group') {
      setGroupThreads(p => ({ ...p, [active.id]: msgs }))
    } else {
      setDmThreads(p => ({ ...p, [active.id]: msgs }))
    }
  }

  function sendMessage() {
    if (!msgInput.trim()) return
    const thread = getThread()
    const newMsg = {
      id:     Date.now(),
      from:   'me',
      name:   'Dr. Sharma',
      text:   msgInput.trim(),
      time:   'Just now',
      pinned: false,
      status: 'sent',
    }
    setThread([...thread, newMsg])
    setMsgInput('')
    setAnnouncement(false)
  }

  function pinMessage(msgId) {
    const thread = getThread()
    setThread(thread.map(m => m.id === msgId ? { ...m, pinned: !m.pinned } : m))
    setContextMenu(null)
  }

  function deleteMessage(msgId) {
    const thread = getThread()
    setThread(thread.filter(m => m.id !== msgId))
    setContextMenu(null)
  }

  function muteStudent(student) {
    setMutedStudents(p => ({
      ...p,
      [student.roll]: !p[student.roll]
    }))
    setStudentMenu(null)
  }

  function removeStudent(student) {
    const thread = getThread()
    setThread(thread.filter(m => m.roll !== student.roll))
    setStudentMenu(null)
  }

  function handleRightClick(e, msg) {
    e.preventDefault()
    if (msg.from === 'system') return
    setContextMenu({ x: e.clientX, y: e.clientY, msg })
    setStudentMenu(null)
  }

  // ── Filtered contacts ───────────────────────────

  const filteredGroups = SECTION_GROUPS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )
  const filteredDMs = DIRECT_CONTACTS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.roll && c.roll.includes(search))
  )

  const thread      = getThread()
  const pinnedMsgs  = thread.filter(m => m.pinned)
  const isGroup     = active.type === 'group'

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <FacultySidebar />

      {/* Click outside to close menus */}
      {(contextMenu || studentMenu) && (
        <div className="fixed inset-0 z-40"
             onClick={() => { setContextMenu(null); setStudentMenu(null) }} />
      )}

      <div className="ml-56 flex-1 flex h-screen overflow-hidden">

        {/* ── CONTACT LIST ── */}
        <div className="w-72 bg-white border-r border-gray-100 flex flex-col flex-shrink-0">

          {/* Header */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <button onClick={() => navigate('/dashboard/faculty')}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400
                           hover:text-gray-700 transition-all">
                <ArrowLeft size={15} />
              </button>
              <h2 className="font-sora font-bold text-sm text-gray-900 flex-1">
                Messages
              </h2>
            </div>
            <div className="relative mb-3">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search contacts..."
                className="input-field pl-8 py-2 text-sm" />
            </div>
            {/* Tab switcher */}
            <div className="flex bg-gray-100 rounded-xl p-1">
              {[
                { id:'groups', label:'Groups',  icon:Users       },
                { id:'dms',    label:'Direct',  icon:MessageSquare },
              ].map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5
                               text-xs font-semibold rounded-lg transition-all
                               ${tab === t.id
                                 ? 'bg-white text-gray-900 shadow-sm'
                                 : 'text-gray-400 hover:text-gray-600'}`}>
                  <t.icon size={12} /> {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact items */}
          <div className="flex-1 overflow-y-auto">

            {tab === 'groups' && (
              <>
                <p className="text-[10px] font-semibold text-gray-400 uppercase
                              tracking-wider px-4 pt-3 pb-1">
                  My Section Groups
                </p>
                {filteredGroups.map(g => (
                  <button key={g.id}
                    onClick={() => { setActive(g); setShowInfo(false); setShowProfile(false) }}
                    className={`w-full flex items-center gap-3 px-4 py-3 transition-all
                                 text-left border-l-2 hover:bg-gray-50
                                 ${active.id === g.id
                                   ? 'border-brand-green bg-brand-greenlight'
                                   : 'border-transparent'}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                                      font-bold text-xs text-white flex-shrink-0 ${g.color}`}>
                      {g.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-gray-800 truncate">{g.name}</p>
                        <span className="text-[10px] text-gray-400 ml-1 flex-shrink-0">{g.time}</span>
                      </div>
                      <p className="text-xs text-gray-400 truncate mt-0.5">{g.lastMsg}</p>
                    </div>
                    {g.unread > 0 && (
                      <span className="w-5 h-5 bg-red-500 text-white text-[10px] font-bold
                                       rounded-full flex items-center justify-center flex-shrink-0">
                        {g.unread}
                      </span>
                    )}
                  </button>
                ))}
              </>
            )}

            {tab === 'dms' && (
              <>
                <p className="text-[10px] font-semibold text-gray-400 uppercase
                              tracking-wider px-4 pt-3 pb-1">
                  Direct Messages
                </p>
                {filteredDMs.map(c => (
                  <button key={c.id}
                    onClick={() => { setActive(c); setShowInfo(false); setShowProfile(false) }}
                    className={`w-full flex items-center gap-3 px-4 py-3 transition-all
                                 text-left border-l-2 hover:bg-gray-50
                                 ${active.id === c.id
                                   ? 'border-brand-blue bg-brand-bluelight'
                                   : 'border-transparent'}`}>
                    <div className="relative flex-shrink-0">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                                        font-bold text-xs text-white ${c.color}`}>
                        {c.initials}
                      </div>
                      {c.online && (
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3
                                         bg-brand-green rounded-full border-2 border-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-gray-800 truncate">{c.name}</p>
                        <span className="text-[10px] text-gray-400 ml-1 flex-shrink-0">{c.time}</span>
                      </div>
                      <p className="text-xs text-gray-400 truncate mt-0.5">{c.lastMsg}</p>
                    </div>
                    {c.unread > 0 && (
                      <span className="w-5 h-5 bg-red-500 text-white text-[10px] font-bold
                                       rounded-full flex items-center justify-center flex-shrink-0">
                        {c.unread}
                      </span>
                    )}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>

        {/* ── CHAT PANEL ── */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

          {/* Chat Header */}
          <div className="bg-white border-b border-gray-100 px-5 py-3
                          flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center
                                font-bold text-xs text-white flex-shrink-0
                                ${active.color}`}>
                {active.initials}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-sora font-semibold text-sm text-gray-900 truncate">
                    {active.name}
                  </p>
                  {isGroup && (
                    <span className="text-[10px] font-semibold bg-green-100 text-green-700
                                     px-2 py-0.5 rounded-full flex-shrink-0">
                      Teacher
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 truncate">
                  {isGroup
                    ? `${active.members} students · Batch 20${active.batch}`
                    : active.role}
                </p>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* DM profile button */}
              {!isGroup && (active.github || active.linkedin) && (
                <button onClick={() => setShowProfile(!showProfile)}
                  className="text-xs text-brand-blue border border-blue-100 bg-brand-bluelight
                             px-3 py-1.5 rounded-xl hover:bg-blue-100 transition-all">
                  Profile
                </button>
              )}
              {/* Group info button */}
              {isGroup && (
                <button onClick={() => { setShowInfo(!showInfo); setShowProfile(false) }}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5
                               rounded-xl border transition-all
                               ${showInfo
                                 ? 'bg-brand-green text-white border-brand-green'
                                 : 'bg-brand-greenlight text-brand-green border-green-100 hover:bg-green-100'}`}>
                  <Users size={12} /> Group Info
                </button>
              )}
              {/* Online indicator for DMs */}
              {!isGroup && active.online !== undefined && (
                <div className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full">
                  <Circle size={6}
                    className={active.online ? 'fill-brand-green text-brand-green' : 'fill-gray-400 text-gray-400'} />
                  <span className={active.online ? 'text-brand-green' : 'text-gray-400'}>
                    {active.online ? 'Online' : 'Offline'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* DM Profile Popup */}
          {showProfile && !isGroup && (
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

          {/* Pinned Messages Bar */}
          {isGroup && pinnedMsgs.length > 0 && (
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

          {/* Announcement Mode Banner */}
          {announcement && isGroup && (
            <div className="bg-brand-bluelight border-b border-blue-100 px-5 py-2
                            flex items-center gap-3">
              <Megaphone size={13} className="text-brand-blue flex-shrink-0" />
              <p className="text-xs text-brand-blue flex-1">
                Announcement mode — your message will be pinned and all students notified
              </p>
              <button onClick={() => setAnnouncement(false)}
                className="p-1 rounded text-brand-blue hover:bg-blue-100 transition-all">
                <X size={12} />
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
                    <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1
                                     rounded-full">
                      {msg.text}
                    </span>
                  </div>
                )
              }

              // My messages (teacher)
              if (msg.from === 'me') {
                return (
                  <div key={msg.id} className="flex justify-end group"
                       onContextMenu={e => handleRightClick(e, msg)}>
                    <div className="max-w-sm flex flex-col items-end">
                      {msg.pinned && (
                        <div className="flex items-center gap-1 mb-1 mr-1">
                          <Pin size={9} className="text-yellow-500" />
                          <span className="text-[9px] text-yellow-600 font-semibold">Pinned</span>
                        </div>
                      )}
                      <div className={`px-4 py-3 rounded-2xl rounded-br-sm text-sm
                                        leading-relaxed relative
                                        ${msg.pinned
                                          ? 'bg-yellow-400 text-yellow-900'
                                          : announcement
                                          ? 'bg-brand-green text-white'
                                          : 'bg-brand-green text-white'}`}>
                        {msg.text}
                        {/* Right-click hint on hover */}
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
                            className={msg.status === 'read' ? 'text-brand-blue' : 'text-gray-400'} />
                        )}
                      </div>
                    </div>
                  </div>
                )
              }

              // Student messages
              const isMuted = mutedStudents[msg.roll]
              if (isMuted) return null

              return (
                <div key={msg.id} className="flex items-start gap-2.5 group"
                     onContextMenu={e => handleRightClick(e, msg)}>
                  <div className="w-8 h-8 rounded-xl bg-brand-bluelight text-brand-blue
                                  flex items-center justify-center font-bold text-[10px]
                                  flex-shrink-0 mt-0.5">
                    {(msg.name || '').split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 max-w-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-gray-700">{msg.name}</span>
                      {msg.roll && (
                        <span className="text-[9px] text-gray-400 font-mono">{msg.roll}</span>
                      )}
                      <span className="text-[10px] text-gray-300">{msg.time}</span>
                      {/* Student actions (group only) */}
                      {isGroup && msg.roll && (
                        <button
                          onClick={() => setStudentMenu(
                            studentMenu?.roll === msg.roll ? null : { ...msg }
                          )}
                          className="opacity-0 group-hover:opacity-100 transition-opacity
                                     p-0.5 rounded hover:bg-gray-100 ml-auto">
                          <MoreVertical size={11} className="text-gray-400" />
                        </button>
                      )}
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl
                                    rounded-bl-sm px-4 py-3 text-sm text-gray-800
                                    leading-relaxed">
                      {msg.text}
                    </div>
                  </div>
                </div>
              )
            })}

            <div ref={bottomRef} />
          </div>

          {/* ── Input Bar ── */}
          <div className="bg-white border-t border-gray-100 px-4 py-3 flex-shrink-0">

            {/* Group quick actions */}
            {isGroup && (
              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => setAnnouncement(!announcement)}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5
                               rounded-xl border transition-all
                               ${announcement
                                 ? 'bg-brand-blue text-white border-brand-blue'
                                 : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300'}`}>
                  <Megaphone size={11} />
                  {announcement ? 'Announcement ON' : 'Post Announcement'}
                </button>
                <button
                  onClick={() => setShowInfo(!showInfo)}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5
                             rounded-xl border bg-gray-50 text-gray-500 border-gray-200
                             hover:border-gray-300 transition-all">
                  <Users size={11} /> Manage Group
                </button>
              </div>
            )}

            <div className="flex items-center gap-3 bg-gray-50 border border-gray-200
                            rounded-2xl px-4 py-2.5">
              <button className="text-gray-400 hover:text-brand-green transition-colors flex-shrink-0">
                <Paperclip size={16} />
              </button>
              <button className="text-gray-400 hover:text-brand-green transition-colors flex-shrink-0">
                <Mic size={16} />
              </button>
              <input
                value={msgInput}
                onChange={e => setMsgInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder={
                  isGroup
                    ? announcement
                      ? 'Type announcement (will be pinned)...'
                      : `Message ${active.name}...`
                    : `Message ${active.name}...`
                }
                className="flex-1 bg-transparent text-sm text-gray-700
                           placeholder-gray-400 focus:outline-none"
              />
              <button
                onClick={sendMessage}
                disabled={!msgInput.trim()}
                className={`w-8 h-8 rounded-xl flex items-center justify-center
                             transition-all flex-shrink-0
                             ${msgInput.trim()
                               ? 'bg-brand-green text-white hover:bg-brand-greendark'
                               : 'bg-gray-200 text-gray-400'}`}>
                <Send size={14} />
              </button>
            </div>

            {isGroup && (
              <p className="text-[10px] text-gray-300 text-center mt-1.5">
                Right-click any message to pin or delete · Click ⋮ on student messages to mute or remove
              </p>
            )}
          </div>
        </div>

        {/* ── GROUP INFO PANEL ── */}
        {showInfo && isGroup && (
          <GroupInfoPanel
            group={active}
            onClose={() => setShowInfo(false)}
          />
        )}
      </div>

      {/* ── Context Menu (right-click) ── */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          msg={contextMenu.msg}
          isGroup={isGroup}
          onPin={() => pinMessage(contextMenu.msg.id)}
          onDelete={() => deleteMessage(contextMenu.msg.id)}
          onClose={() => setContextMenu(null)}
        />
      )}

      {/* ── Student Action Menu ── */}
      {studentMenu && (
        <StudentMenu
          student={studentMenu}
          onMute={() => muteStudent(studentMenu)}
          onRemove={() => removeStudent(studentMenu)}
          onClose={() => setStudentMenu(null)}
        />
      )}
    </div>
  )
}