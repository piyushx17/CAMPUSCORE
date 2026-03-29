import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'
import {
  ArrowLeft, Search, Send, Paperclip, Mic,
  CheckCheck, Circle, X, Globe, Link
} from 'lucide-react'

// ── Mock Contacts ─────────────────────────────────

const CONTACTS = [
  {
    id: 1,
    name:     'Dr. Sharma',
    role:     'Teacher · DSA',
    initials: 'DS',
    color:    'bg-brand-green',
    roleType: 'teacher',
    online:   true,
    lastMsg:  'Graph assignment has been graded.',
    time:     '2m',
    unread:   1,
    github:   'https://github.com/drsharma',
    linkedin: 'https://linkedin.com/in/drsharma',
  },
  {
    id: 2,
    name:     'Aryan (CR)',
    role:     'Class Rep · DSA',
    initials: 'AR',
    color:    'bg-brand-blue',
    roleType: 'cr',
    online:   true,
    lastMsg:  'Extra class Thursday 3PM!',
    time:     '15m',
    unread:   2,
    github:   '',
    linkedin: '',
  },
  {
    id: 3,
    name:     'Prof. Mishra',
    role:     'Teacher · OS',
    initials: 'PM',
    color:    'bg-purple-500',
    roleType: 'teacher',
    online:   false,
    lastMsg:  'Lab exam next Friday.',
    time:     '1h',
    unread:   0,
    github:   '',
    linkedin: 'https://linkedin.com/in/profmishra',
  },
  {
    id: 4,
    name:     'Rahul Mehta',
    role:     'Classmate · Sec 7',
    initials: 'RM',
    color:    'bg-purple-500',
    roleType: 'student',
    online:   true,
    lastMsg:  'Hey, do you have DSA notes?',
    time:     '3h',
    unread:   0,
    github:   'https://github.com/rahulmehta',
    linkedin: '',
  },
  {
    id: 5,
    name:     'Dean Office',
    role:     'Administrative',
    initials: 'DO',
    color:    'bg-gray-600',
    roleType: 'admin',
    online:   true,
    lastMsg:  'Your request has been noted.',
    time:     '1d',
    unread:   0,
    github:   '',
    linkedin: '',
  },
  {
    id: 6,
    name:     'Dr. Nanda',
    role:     'Teacher · DBMS',
    initials: 'DN',
    color:    'bg-teal-500',
    roleType: 'teacher',
    online:   false,
    lastMsg:  'DBMS assignment graded — check marks.',
    time:     '2d',
    unread:   0,
    github:   '',
    linkedin: '',
  },
]

// ── Mock Thread Data ──────────────────────────────

const INITIAL_THREADS = {
  1: [
    { id:1, from:'them', text:'Hello Piyush! Hope your DSA studies are going well.', time:'9:00 AM', status:'read' },
    { id:2, from:'me',   text:'Good morning sir! Yes, going through graph algorithms now.', time:'9:05 AM', status:'read' },
    { id:3, from:'them', text:'Good. Make sure to focus on Dijkstra and Bellman-Ford for the mid-sem.', time:'9:07 AM', status:'read' },
    { id:4, from:'me',   text:'Understood sir, will cover those today.', time:'9:10 AM', status:'read' },
    { id:5, from:'them', text:'Graph assignment has been graded. Check the Assignment section for your marks and feedback.', time:'2:34 PM', status:'delivered' },
  ],
  2: [
    { id:1, from:'them', text:'Hey everyone! Dr. Sharma has scheduled an extra class Thursday 3PM Room 301. Mandatory!', time:'11:00 AM', status:'read' },
    { id:2, from:'me',   text:'Thanks for letting us know!', time:'11:05 AM', status:'read' },
    { id:3, from:'them', text:'Also, Assignment 4 is due April 5. Don\'t forget!', time:'11:08 AM', status:'delivered' },
  ],
  3: [
    { id:1, from:'them', text:'Lab exam has been rescheduled to next Friday.', time:'10:00 AM', status:'read' },
    { id:2, from:'me',   text:'Thank you for letting us know sir.', time:'10:05 AM', status:'read' },
    { id:3, from:'them', text:'Lab exam next Friday. Syllabus: all units covered so far.', time:'1h', status:'delivered' },
  ],
  4: [
    { id:1, from:'them', text:'Hey, do you have the DSA notes from yesterday\'s class?', time:'4:00 PM', status:'read' },
    { id:2, from:'me',   text:'Yes! I\'ll share them in the group chat.', time:'4:05 PM', status:'read' },
    { id:3, from:'them', text:'Hey, do you have DSA notes?', time:'3h', status:'delivered' },
  ],
  5: [
    { id:1, from:'them', text:'Dear student, your section allocation request has been received.', time:'Yesterday', status:'read' },
    { id:2, from:'me',   text:'Thank you, I\'ll wait for the update.', time:'Yesterday', status:'read' },
    { id:3, from:'them', text:'Your request has been noted. We will process it shortly.', time:'1d', status:'delivered' },
  ],
  6: [
    { id:1, from:'them', text:'Your DBMS Assignment 3 has been graded. Score: 19/20. Excellent work!', time:'2d', status:'read' },
    { id:2, from:'me',   text:'Thank you so much sir!', time:'2d', status:'read' },
    { id:3, from:'them', text:'DBMS assignment graded — check your marks in the Subject Room.', time:'2d', status:'read' },
  ],
}

// ── Role colors ───────────────────────────────────

const roleColors = {
  teacher: 'bg-brand-green',
  cr:      'bg-brand-blue',
  student: 'bg-purple-500',
  admin:   'bg-gray-600',
}

// ── Main Component ────────────────────────────────

export default function Messages() {
  const navigate = useNavigate()

  const [active,       setActive]       = useState(CONTACTS[0])
  const [search,       setSearch]       = useState('')
  const [msgInput,     setMsgInput]     = useState('')
  const [threads,      setThreads]      = useState(INITIAL_THREADS)
  const [showProfile,  setShowProfile]  = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [active, threads])

  // ── Helpers ───────────────────────────────────────

  function getThread() {
    return threads[active.id] || []
  }

  function sendMessage() {
    if (!msgInput.trim()) return
    const newMsg = {
      id:     Date.now(),
      from:   'me',
      text:   msgInput.trim(),
      time:   'Just now',
      status: 'sent',
    }
    setThreads(p => ({
      ...p,
      [active.id]: [...(p[active.id] || []), newMsg],
    }))
    setMsgInput('')
  }

  const filtered = CONTACTS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.role.toLowerCase().includes(search.toLowerCase())
  )

  const thread = getThread()

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <StudentSidebar />

      <div className="ml-56 flex-1 flex h-screen overflow-hidden">

        {/* ── CONTACT LIST ── */}
        <div className="w-72 bg-white border-r border-gray-100 flex flex-col flex-shrink-0">

          {/* Header */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={() => navigate('/dashboard/student')}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400
                           hover:text-gray-700 transition-all"
              >
                <ArrowLeft size={15} />
              </button>
              <h2 className="font-sora font-bold text-sm text-gray-900">
                Direct Messages
              </h2>
            </div>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search contacts..."
                className="input-field pl-8 py-2 text-sm"
              />
            </div>
          </div>

          {/* Contact List */}
          <div className="flex-1 overflow-y-auto">

            {/* Section labels */}
            <p className="text-[10px] font-semibold text-gray-400 uppercase
                          tracking-wider px-4 pt-3 pb-1">
              Teachers & Staff
            </p>
            {filtered.filter(c => c.roleType === 'teacher' || c.roleType === 'admin').map(c => (
              <ContactItem
                key={c.id}
                contact={c}
                active={active}
                onClick={() => { setActive(c); setShowProfile(false) }}
              />
            ))}

            <p className="text-[10px] font-semibold text-gray-400 uppercase
                          tracking-wider px-4 pt-4 pb-1">
              CRs & Classmates
            </p>
            {filtered.filter(c => c.roleType === 'cr' || c.roleType === 'student').map(c => (
              <ContactItem
                key={c.id}
                contact={c}
                active={active}
                onClick={() => { setActive(c); setShowProfile(false) }}
              />
            ))}

          </div>
        </div>

        {/* ── CHAT PANEL ── */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* Chat Header */}
          <div className="bg-white border-b border-gray-100 px-5 py-3
                          flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center
                                font-bold text-xs text-white flex-shrink-0
                                ${roleColors[active.roleType]}`}>
                {active.initials}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-sora font-semibold text-sm text-gray-900">
                    {active.name}
                  </p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5
                                     rounded-full capitalize
                                     ${active.roleType === 'teacher' ? 'bg-green-100 text-green-700'   :
                                       active.roleType === 'cr'      ? 'bg-blue-100  text-brand-blue'   :
                                       active.roleType === 'admin'   ? 'bg-gray-100  text-gray-600'     :
                                                                        'bg-purple-100 text-purple-600' }`}>
                    {active.roleType}
                  </span>
                </div>
                <p className="text-xs text-gray-400">{active.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {(active.github || active.linkedin) && (
                <button
                  onClick={() => setShowProfile(!showProfile)}
                  className="text-xs text-brand-blue border border-blue-100
                             bg-brand-bluelight px-3 py-1.5 rounded-xl
                             hover:bg-blue-100 transition-all"
                >
                  View Profile
                </button>
              )}
              <div className={`flex items-center gap-1.5 text-xs
                                ${active.online ? 'text-brand-green' : 'text-gray-400'}`}>
                <Circle
                  size={6}
                  className={active.online ? 'fill-brand-green' : 'fill-gray-400'}
                />
                {active.online ? 'Online' : 'Offline'}
              </div>
            </div>
          </div>

          {/* Profile Popup */}
          {showProfile && (
            <div className="bg-white border-b border-gray-100 px-5 py-4
                            flex items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center
                                font-bold text-lg text-white ${roleColors[active.roleType]}`}>
                {active.initials}
              </div>
              <div className="flex-1">
                <p className="font-sora font-bold text-gray-900">{active.name}</p>
                <p className="text-sm text-gray-500">{active.role}</p>
                <div className="flex gap-4 mt-2">
                  {active.github && (
  <a
    href={active.github}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-1.5 text-xs text-gray-600
               hover:text-brand-blue transition-colors"
  >
    <Globe size={13} /> GitHub
  </a>
)}
{active.linkedin && (
  <a
    href={active.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-1.5 text-xs text-gray-600
               hover:text-brand-blue transition-colors"
  >
    <Link size={13} /> LinkedIn
  </a>
)}
                </div>
              </div>
              <button
                onClick={() => setShowProfile(false)}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">

            <div className="flex justify-center">
              <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                Today
              </span>
            </div>

            {thread.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-sm flex flex-col
                                  ${msg.from === 'me' ? 'items-end' : 'items-start'}`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed
                                    ${msg.from === 'me'
                                      ? 'bg-brand-blue text-white rounded-br-sm'
                                      : 'bg-white border border-gray-100 text-gray-800 rounded-bl-sm'}`}>
                    {msg.text}
                  </div>
                  <div className={`flex items-center gap-1 mt-1
                                    ${msg.from === 'me' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-[10px] text-gray-400">{msg.time}</span>
                    {msg.from === 'me' && (
                      <CheckCheck
                        size={11}
                        className={msg.status === 'read' ? 'text-brand-blue' : 'text-gray-400'}
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}

            {thread.length === 0 && (
              <div className="flex flex-col items-center justify-center h-48 text-center">
                <p className="text-gray-400 text-sm">No messages yet.</p>
                <p className="text-gray-300 text-xs mt-1">Start the conversation below.</p>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Message Input */}
          <div className="bg-white border-t border-gray-100 px-4 py-3 flex-shrink-0">
            <div className="flex items-center gap-3 bg-gray-50 border border-gray-200
                            rounded-2xl px-4 py-2.5">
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
                placeholder={`Message ${active.name}...`}
                className="flex-1 bg-transparent text-sm text-gray-700
                           placeholder-gray-400 focus:outline-none"
              />
              <button
                onClick={sendMessage}
                disabled={!msgInput.trim()}
                className={`w-8 h-8 rounded-xl flex items-center justify-center
                             transition-all flex-shrink-0
                             ${msgInput.trim()
                               ? 'bg-brand-blue text-white hover:bg-brand-bluedark'
                               : 'bg-gray-200 text-gray-400'}`}
              >
                <Send size={14} />
              </button>
            </div>
            <p className="text-[10px] text-gray-300 text-center mt-1.5">
              Messages are private and secured. No personal numbers shared.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

// ── Contact Item sub-component ────────────────────

function ContactItem({ contact: c, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 transition-all
                   text-left border-l-2 hover:bg-gray-50
                   ${active.id === c.id
                     ? 'border-brand-blue bg-brand-bluelight'
                     : 'border-transparent'}`}
    >
      <div className="relative flex-shrink-0">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                          font-bold text-xs text-white ${c.color}`}>
          {c.initials}
        </div>
        {c.online && (
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-brand-green
                           rounded-full border-2 border-white" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-800 truncate">{c.name}</p>
          <span className="text-[10px] text-gray-400 flex-shrink-0 ml-1">{c.time}</span>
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
  )
}