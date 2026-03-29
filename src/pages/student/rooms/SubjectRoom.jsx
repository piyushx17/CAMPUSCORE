import { useState, useRef, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import StudentSidebar from '../../../components/StudentSidebar'
import {
  ArrowLeft, Megaphone, FileText, MessageSquare,
  ThumbsUp, CheckCheck, Paperclip, Mic, Send,
  ChevronUp, ChevronDown, CheckCircle2, Clock,
  Upload, AlertTriangle, BookOpen
} from 'lucide-react'

const ROOM_DATA = {
  dsa:  { code:'DSA',  name:'Design & Analysis of Algorithms', teacher:'Dr. Sharma',   color:'blue'  },
  os:   { code:'OS',   name:'Operating Systems',               teacher:'Prof. Mishra', color:'green' },
  dbms: { code:'DBMS', name:'Database Management Systems',     teacher:'Dr. Nanda',    color:'blue'  },
  cn:   { code:'CN',   name:'Computer Networks',               teacher:'Dr. Rao',      color:'green' },
  toc:  { code:'TOC',  name:'Theory of Computation',           teacher:'Prof. Singh',  color:'blue'  },
  wt:   { code:'WT',   name:'Web Technologies',                teacher:'Ms. Priya',    color:'green' },
}

// ── Mock Data ──────────────────────────────────────

const ANNOUNCEMENTS = [
  {
    id:1, pinned:true,
    title:'Mid-Semester Exam Notice',
    body:'Mid-semester exams will be held from March 28–April 2. Syllabus: Units 1–4. Bring your ID cards.',
    time:'Mar 15, 9:00 AM', seen:87, total:98,
    reactions:{ noted:72, done:0, question:5 },
  },
  {
    id:2, pinned:false,
    title:'Extra Class — Thursday 3PM',
    body:'An extra class has been scheduled for Thursday, March 21 at 3:00 PM in Room 301. Attendance is mandatory. We will cover Graph Algorithms (Dijkstra, Bellman-Ford).',
    time:'Mar 17, 11:30 AM', seen:74, total:98,
    reactions:{ noted:68, done:0, question:2 },
  },
  {
    id:3, pinned:false,
    title:'Reference Material Uploaded',
    body:'Slides for Unit 4 (Graph Algorithms) have been uploaded to the materials section. Please go through them before Thursday\'s extra class.',
    time:'Mar 18, 2:00 PM', seen:61, total:98,
    reactions:{ noted:55, done:8, question:1 },
  },
]

const ASSIGNMENTS = [
  {
    id:1,
    title:'Assignment 3 — Graph Algorithms',
    desc:'Implement Dijkstra\'s shortest path algorithm and Prim\'s MST algorithm in C++. Submit as a .zip file containing source code and a report explaining your approach and time complexity analysis.',
    dueDate:'March 22, 2025 — 11:59 PM',
    maxMarks:20,
    status:'graded',
    submittedAt:'Mar 21, 10:34 PM',
    marks:17,
    feedback:'Excellent implementation of Dijkstra. The report was well-structured. Minor issue with edge case handling in Prim\'s — deduct 3 marks. Overall great work.',
    classAvg:14.3,
  },
  {
    id:2,
    title:'Assignment 4 — Dynamic Programming',
    desc:'Solve the following DP problems: (1) Longest Common Subsequence, (2) 0/1 Knapsack, (3) Matrix Chain Multiplication. For each problem, provide the recurrence relation, bottom-up table, and working code in C/C++.',
    dueDate:'April 5, 2025 — 11:59 PM',
    maxMarks:25,
    status:'open',
    submittedAt:null,
    marks:null,
    feedback:null,
    classAvg:null,
  },
  {
    id:3,
    title:'Assignment 2 — Sorting & Searching',
    desc:'Compare time complexity of Merge Sort, Quick Sort, and Heap Sort experimentally using large datasets.',
    dueDate:'March 8, 2025 — 11:59 PM',
    maxMarks:20,
    status:'graded',
    submittedAt:'Mar 7, 9:15 PM',
    marks:19,
    feedback:'Near-perfect submission. Clean code, thorough analysis. Excellent.',
    classAvg:15.1,
  },
]

const DISCUSSIONS = [
  {
    id:1,
    author:'Rahul M.', authorInit:'RM', role:'student',
    time:'Mar 18, 3:42 PM',
    text:'Can someone explain the difference between Prim\'s and Kruskal\'s MST? When do we prefer one over the other?',
    upvotes:12,
    resolved:true,
    replies:[
      { author:'Dr. Sharma', authorInit:'DS', role:'teacher',
        time:'Mar 18, 4:10 PM',
        text:'Great question! Prim\'s works well for dense graphs (adjacency matrix) with O(V²), while Kruskal\'s is better for sparse graphs using union-find O(E log E). For most competitive programming problems with sparse graphs, Kruskal\'s is preferred.' },
      { author:'Priya S.', authorInit:'PS', role:'student',
        time:'Mar 18, 4:45 PM',
        text:'Thanks! So basically Prim\'s = dense, Kruskal\'s = sparse. Got it!' },
    ],
  },
  {
    id:2,
    author:'Aditya K.', authorInit:'AK', role:'student',
    time:'Mar 19, 10:15 AM',
    text:'Will the mid-sem include dynamic programming or only greedy and graphs?',
    upvotes:24,
    resolved:true,
    replies:[
      { author:'Dr. Sharma', authorInit:'DS', role:'teacher',
        time:'Mar 19, 11:00 AM',
        text:'The mid-semester will cover Units 1–4: Sorting, Divide & Conquer, Greedy Algorithms, and Graph Algorithms. Dynamic Programming starts in Unit 5 which is for the end-semester exam.' },
    ],
  },
  {
    id:3,
    author:'Sneha P.', authorInit:'SP', role:'student',
    time:'Mar 20, 2:30 PM',
    text:'Is the Assignment 4 deadline strict or can we get an extension? Some of us have the CN lab exam on April 4.',
    upvotes:18,
    resolved:false,
    replies:[],
  },
]

// ── Sub-components ────────────────────────────────

function OfficialChannel() {
  const [reactions, setReactions] = useState({})

  function react(annId, type) {
    setReactions(prev => ({
      ...prev,
      [annId]: prev[annId] === type ? null : type
    }))
  }

  return (
    <div className="space-y-4 p-5">
      {ANNOUNCEMENTS.map(ann => (
        <div key={ann.id}
          className={`border rounded-2xl overflow-hidden
                       ${ann.pinned ? 'border-brand-blue' : 'border-gray-100'}`}>
          {ann.pinned && (
            <div className="bg-brand-blue px-4 py-1.5 flex items-center gap-2">
              <span className="text-white text-xs font-semibold">📌 Pinned Announcement</span>
            </div>
          )}
          <div className="p-5 bg-white">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-sora font-semibold text-gray-900">{ann.title}</h4>
              <span className="text-xs text-gray-400 ml-4 flex-shrink-0">{ann.time}</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">{ann.body}</p>

            <div className="flex items-center justify-between">
              {/* Reactions */}
              <div className="flex items-center gap-2">
                {[
                  { key:'noted',    emoji:'👍', label:'Noted' },
                  { key:'done',     emoji:'✅', label:'Done'  },
                  { key:'question', emoji:'❓', label:'Query' },
                ].map(r => (
                  <button key={r.key}
                    onClick={() => react(ann.id, r.key)}
                    className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl
                                 border transition-all
                                 ${reactions[ann.id] === r.key
                                   ? 'bg-brand-bluelight border-brand-blue text-brand-blue'
                                   : 'bg-gray-50 border-gray-100 text-gray-500 hover:border-gray-200'}`}>
                    {r.emoji}
                    <span>{ann.reactions[r.key] + (reactions[ann.id] === r.key ? 1 : 0)}</span>
                  </button>
                ))}
              </div>
              {/* Read receipt */}
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <CheckCheck size={12} className="text-brand-green" />
                {ann.seen}/{ann.total} seen
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function AssignmentsTab() {
  const [submitting, setSubmitting]     = useState(null)
  const [submitText, setSubmitText]     = useState('')
  const [submitted, setSubmitted]       = useState({})
  const [expandedId, setExpandedId]     = useState(null)
  const fileRef = useRef(null)

  function handleSubmit(asgId) {
    if (!submitText.trim()) return
    setSubmitted(p => ({ ...p, [asgId]: true }))
    setSubmitting(null)
    setSubmitText('')
  }

  const statusCfg = {
    open:   { badge:'bg-blue-100 text-blue-700',   label:'Open',   icon:Clock },
    graded: { badge:'bg-green-100 text-green-700', label:'Graded', icon:CheckCircle2 },
    closed: { badge:'bg-gray-100 text-gray-500',   label:'Closed', icon:AlertTriangle },
  }

  return (
    <div className="space-y-4 p-5">
      {ASSIGNMENTS.map(asg => {
        const scfg       = statusCfg[asg.status]
        const isExpanded = expandedId === asg.id
        const isSubmitted = submitted[asg.id]

        return (
          <div key={asg.id}
            className="bg-white border border-gray-100 rounded-2xl overflow-hidden">

            {/* Header */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5
                                       rounded-full ${scfg.badge}`}>
                      {scfg.label}
                    </span>
                    {asg.status === 'open' && (
                      <span className="text-xs text-yellow-600 flex items-center gap-1">
                        <Clock size={11} /> Due: {asg.dueDate}
                      </span>
                    )}
                  </div>
                  <h4 className="font-sora font-semibold text-gray-900">{asg.title}</h4>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-sora font-bold text-lg text-brand-blue">
                    {asg.marks !== null ? `${asg.marks}/${asg.maxMarks}` : `—/${asg.maxMarks}`}
                  </p>
                  <p className="text-xs text-gray-400">marks</p>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mb-3">{asg.desc}</p>

              {/* Graded feedback */}
              {asg.status === 'graded' && asg.feedback && (
                <div className="bg-green-50 border border-green-100 rounded-xl p-3 mb-3">
                  <p className="text-xs font-semibold text-green-700 mb-1 flex items-center gap-1">
                    <CheckCircle2 size={11} /> Teacher Feedback
                  </p>
                  <p className="text-xs text-green-700 leading-relaxed">{asg.feedback}</p>
                  {asg.classAvg && (
                    <p className="text-xs text-green-600 mt-1.5 opacity-70">
                      Class average: {asg.classAvg}/{asg.maxMarks}
                    </p>
                  )}
                </div>
              )}

              {/* Submitted confirmation */}
              {(isSubmitted || asg.submittedAt) && asg.status !== 'graded' && (
                <div className="flex items-center gap-2 bg-blue-50 border border-blue-100
                                rounded-xl p-3 mb-3 text-xs text-brand-blue">
                  <CheckCircle2 size={13} className="flex-shrink-0" />
                  Submitted {isSubmitted ? 'just now' : `on ${asg.submittedAt}`} · Awaiting grading
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setExpandedId(isExpanded ? null : asg.id)}
                  className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600">
                  {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  {isExpanded ? 'Hide' : 'Show'} submission box
                </button>
              </div>
            </div>

            {/* Submission Box */}
            {isExpanded && asg.status === 'open' && !isSubmitted && (
              <div className="border-t border-gray-100 p-5 bg-gray-50">
                <p className="text-xs font-semibold text-gray-600 mb-3">
                  Your Submission
                </p>
                <textarea
                  value={submitText}
                  onChange={e => setSubmitText(e.target.value)}
                  rows={5}
                  placeholder="Type your answer here, or upload a file below..."
                  className="input-field resize-none mb-3 text-sm"
                />
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="flex items-center gap-2 text-xs text-gray-500
                               hover:text-brand-blue transition-colors bg-white
                               border border-gray-200 px-3 py-2 rounded-xl hover:border-blue-200">
                    <Upload size={13} /> Upload File (PDF, ZIP, Image)
                  </button>
                  <input ref={fileRef} type="file" className="hidden"
                    accept=".pdf,.zip,.png,.jpg,.doc,.docx" />
                  <button
                    onClick={() => handleSubmit(asg.id)}
                    disabled={!submitText.trim()}
                    className={`btn-primary text-sm px-5 py-2
                                 ${!submitText.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    Submit Assignment
                  </button>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function DiscussionTab() {
  const [messages, setMessages]   = useState([
    { id:1, author:'You', authorInit:'PP', role:'student',
      time:'Mar 20, 9:00 AM', text:'When will Assignment 4 be posted?', upvotes:3, replies:[], resolved:false },
  ])
  const [newMsg, setNewMsg]       = useState('')
  const [upvoted, setUpvoted]     = useState({})
  const [expanded, setExpanded]   = useState({})
  const [replyTo, setReplyTo]     = useState(null)
  const [replyText, setReplyText] = useState('')

  function sendMessage() {
    if (!newMsg.trim()) return
    setMessages(prev => [...prev, {
      id: Date.now(), author:'You', authorInit:'PP', role:'student',
      time:'Just now', text:newMsg, upvotes:0, replies:[], resolved:false
    }])
    setNewMsg('')
  }

  function sendReply(doubtId) {
    if (!replyText.trim()) return
    setMessages(prev => prev.map(d =>
      d.id === doubtId
        ? { ...d, replies:[...d.replies, {
            author:'You', authorInit:'PP', role:'student',
            time:'Just now', text:replyText }] }
        : d
    ))
    setReplyText('')
    setReplyTo(null)
  }

  const allDoubts = [...DISCUSSIONS, ...messages]

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {allDoubts.map(d => (
          <div key={d.id}
            className={`bg-white border rounded-2xl overflow-hidden
                         ${d.resolved ? 'border-green-100' : 'border-gray-100'}`}>
            {d.resolved && (
              <div className="bg-green-50 border-b border-green-100 px-4 py-1.5">
                <span className="text-xs font-semibold text-brand-green flex items-center gap-1">
                  <CheckCircle2 size={11} /> Resolved by teacher
                </span>
              </div>
            )}
            <div className="p-4">
              {/* Author */}
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center
                                  font-bold text-xs
                                  ${d.role === 'teacher'
                                    ? 'bg-brand-green text-white'
                                    : 'bg-brand-bluelight text-brand-blue'}`}>
                  {d.authorInit}
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-800">{d.author}</span>
                  {d.role === 'teacher' && (
                    <span className="ml-1.5 text-[10px] font-semibold bg-green-100
                                     text-green-700 px-1.5 py-0.5 rounded-full">
                      Teacher
                    </span>
                  )}
                  <span className="text-xs text-gray-400 ml-2">{d.time}</span>
                </div>
              </div>

              <p className="text-sm text-gray-700 leading-relaxed mb-3">{d.text}</p>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setUpvoted(p => ({ ...p, [d.id]: !p[d.id] }))}
                  className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-xl
                               border transition-all
                               ${upvoted[d.id]
                                 ? 'bg-brand-bluelight border-brand-blue text-brand-blue'
                                 : 'bg-gray-50 border-gray-100 text-gray-400 hover:border-gray-200'}`}>
                  <ChevronUp size={12} />
                  {d.upvotes + (upvoted[d.id] ? 1 : 0)}
                </button>
                <button
                  onClick={() => setReplyTo(replyTo === d.id ? null : d.id)}
                  className="text-xs text-gray-400 hover:text-brand-blue transition-colors">
                  Reply ({d.replies.length})
                </button>
                <button
                  onClick={() => setExpanded(p => ({ ...p, [d.id]: !p[d.id] }))}
                  className="text-xs text-gray-400 hover:text-gray-600 ml-auto">
                  {expanded[d.id] ? 'Hide' : 'Show'} replies
                </button>
              </div>

              {/* Replies */}
              {(expanded[d.id] || d.replies.length > 0) && d.replies.length > 0 && (
                <div className="mt-3 pl-4 border-l-2 border-gray-100 space-y-3">
                  {d.replies.map((r, ri) => (
                    <div key={ri}>
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center
                                          font-bold text-[10px]
                                          ${r.role === 'teacher'
                                            ? 'bg-brand-green text-white'
                                            : 'bg-gray-100 text-gray-600'}`}>
                          {r.authorInit}
                        </div>
                        <span className="text-xs font-semibold text-gray-700">{r.author}</span>
                        {r.role === 'teacher' && (
                          <span className="text-[10px] font-semibold bg-green-100
                                           text-green-700 px-1.5 py-0.5 rounded-full">
                            Teacher
                          </span>
                        )}
                        <span className="text-xs text-gray-300">{r.time}</span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed ml-8">{r.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply box */}
              {replyTo === d.id && (
                <div className="mt-3 flex gap-2">
                  <input
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendReply(d.id)}
                    placeholder="Write a reply..."
                    className="input-field flex-1 py-2 text-sm"
                  />
                  <button onClick={() => sendReply(d.id)} className="btn-primary px-3 py-2">
                    <Send size={13} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="border-t border-gray-100 bg-white p-4">
        <div className="flex items-center gap-3 bg-gray-50 border border-gray-200
                        rounded-2xl px-4 py-2.5">
          <button className="text-gray-400 hover:text-brand-blue transition-colors">
            <Paperclip size={16} />
          </button>
          <button className="text-gray-400 hover:text-brand-blue transition-colors">
            <Mic size={16} />
          </button>
          <input
            value={newMsg}
            onChange={e => setNewMsg(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Post a doubt or message..."
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400
                       focus:outline-none"
          />
          <button onClick={sendMessage} disabled={!newMsg.trim()}
            className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all
                         ${newMsg.trim()
                           ? 'bg-brand-blue text-white hover:bg-brand-bluedark'
                           : 'bg-gray-200 text-gray-400'}`}>
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main Component ────────────────────────────────

export default function SubjectRoom() {
  const { id }     = useParams()
  const navigate   = useNavigate()
  const [tab, setTab] = useState('official')

  const room = ROOM_DATA[id] || ROOM_DATA.dsa

  const tabs = [
    { id:'official',   label:'Official Channel', icon:Megaphone,     count:null },
    { id:'assignments',label:'Assignments',       icon:FileText,      count:2    },
    { id:'discussion', label:'Discussion',        icon:MessageSquare, count:3    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <StudentSidebar />

      <div className="ml-56 flex-1 flex flex-col h-screen">

        {/* Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100">
          <div className="flex items-center gap-3 px-6 h-14">
            <button onClick={() => navigate('/dashboard/student/rooms')}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-all
                         text-gray-400 hover:text-gray-700">
              <ArrowLeft size={16} />
            </button>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center
                              font-sora font-bold text-xs flex-shrink-0
                              ${room.color === 'blue'
                                ? 'bg-brand-bluelight text-brand-blue'
                                : 'bg-brand-greenlight text-brand-green'}`}>
              {room.code}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-sora font-bold text-sm text-gray-900 truncate">
                {room.name}
              </h1>
              <p className="text-xs text-gray-400">
                {room.teacher} · Section 7 · 98 students
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-t border-gray-100 px-6">
            {tabs.map(t => (
              <button key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium
                             border-b-2 transition-all relative
                             ${tab === t.id
                               ? room.color === 'blue'
                                 ? 'border-brand-blue text-brand-blue'
                                 : 'border-brand-green text-brand-green'
                               : 'border-transparent text-gray-400 hover:text-gray-600'}`}>
                <t.icon size={14} />
                {t.label}
                {t.count && (
                  <span className="bg-red-500 text-white text-[9px] font-bold
                                   w-4 h-4 rounded-full flex items-center justify-center">
                    {t.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </header>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto">
          {tab === 'official'    && <OfficialChannel />}
          {tab === 'assignments' && <AssignmentsTab />}
          {tab === 'discussion'  && <DiscussionTab />}
        </div>
      </div>
    </div>
  )
}