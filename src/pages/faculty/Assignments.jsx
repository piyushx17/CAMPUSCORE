import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FacultySidebar from '../../components/FacultySidebar'
import {
  ArrowLeft, Plus, FileText, CheckCircle2,
  Clock, ChevronDown, ChevronUp, Save, X
} from 'lucide-react'

const ASSIGNMENTS = [
  {
    id:1, title:'Assignment 4 — Dynamic Programming',
    section:'Section 07', batch:'23', subject:'DSA',
    dueDate:'Apr 5, 2025', maxMarks:25, status:'active',
    submissions:[
      { roll:'23051438', name:'Piyush Pandey',  submittedAt:'Apr 3, 11:30 PM', marks:null, feedback:'' },
      { roll:'23051440', name:'Rahul Mehta',    submittedAt:'Apr 4, 9:15 AM',  marks:22,   feedback:'Excellent work on LCS.' },
      { roll:'23051441', name:'Priya Singh',    submittedAt:'Apr 4, 2:00 PM',  marks:null, feedback:'' },
      { roll:'23051442', name:'Aditya Kumar',   submittedAt:'Apr 3, 8:45 PM',  marks:20,   feedback:'Good. Matrix chain needs improvement.' },
      { roll:'23051443', name:'Sneha Patel',    submittedAt:'Apr 5, 11:58 PM', marks:null, feedback:'' },
    ],
    totalStudents:98,
  },
]

export default function FacultyAssignments() {
  const navigate   = useNavigate()
  const [showCreate, setShowCreate] = useState(false)
  const [expanded,   setExpanded]   = useState({})
  const [grades,     setGrades]     = useState({})
  const [feedbacks,  setFeedbacks]  = useState({})
  const [saved,      setSaved]      = useState({})

  // Create form
  const [form, setForm] = useState({
    title:'', desc:'', section:'07', dueDate:'', maxMarks:20,
  })

  function handleGrade(asgId, roll, marks, feedback) {
    setGrades(p   => ({ ...p, [`${asgId}-${roll}`]: marks    }))
    setFeedbacks(p => ({ ...p, [`${asgId}-${roll}`]: feedback }))
  }

  function saveGrade(asgId, roll) {
    setSaved(p => ({ ...p, [`${asgId}-${roll}`]: true }))
    setTimeout(() => setSaved(p => ({ ...p, [`${asgId}-${roll}`]: false })), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <FacultySidebar />
      <div className="ml-56 flex-1 flex flex-col">

        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center gap-3 px-6 h-14">
          <button onClick={() => navigate('/dashboard/faculty')}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-all text-gray-400 hover:text-gray-700">
            <ArrowLeft size={16} />
          </button>
          <div className="flex-1">
            <h1 className="font-sora font-bold text-base text-gray-900">Assignments</h1>
            <p className="text-xs text-gray-400">Create, view submissions, grade</p>
          </div>
          <button onClick={() => setShowCreate(!showCreate)}
            className="btn-green text-sm px-4 py-2">
            <Plus size={15} /> New Assignment
          </button>
        </header>

        <main className="flex-1 p-6 space-y-5">

          {/* Create Form */}
          {showCreate && (
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-sora font-semibold text-gray-900">Create Assignment</h3>
                <button onClick={() => setShowCreate(false)}
                  className="p-1 rounded-lg hover:bg-gray-100 text-gray-400">
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                    Assignment Title
                  </label>
                  <input value={form.title}
                    onChange={e => setForm(p=>({...p,title:e.target.value}))}
                    placeholder="e.g. Assignment 5 — Graph Algorithms"
                    className="input-field" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                    Description / Instructions
                  </label>
                  <textarea rows={4} value={form.desc}
                    onChange={e => setForm(p=>({...p,desc:e.target.value}))}
                    placeholder="Describe what students need to do..."
                    className="input-field resize-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Section</label>
                  <select className="input-field" value={form.section}
                    onChange={e => setForm(p=>({...p,section:e.target.value}))}>
                    {['07','12','19','34','47'].map(s=>(
                      <option key={s}>Section {s}</option>
                    ))}
                    <option disabled>── Batch 24 ──</option>
                    {['03','08','21'].map(s=>(
                      <option key={s}>Section {s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                    Due Date & Time
                  </label>
                  <input type="datetime-local" className="input-field" value={form.dueDate}
                    onChange={e => setForm(p=>({...p,dueDate:e.target.value}))} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                    Maximum Marks
                  </label>
                  <input type="number" min="1" max="100" className="input-field"
                    value={form.maxMarks}
                    onChange={e => setForm(p=>({...p,maxMarks:e.target.value}))} />
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setShowCreate(false)} className="btn-outline px-5">Cancel</button>
                <button className="btn-green px-6">
                  <Save size={14} /> Post Assignment
                </button>
              </div>
            </div>
          )}

          {/* Assignments List */}
          {ASSIGNMENTS.map(asg => {
            const isExpanded   = expanded[asg.id]
            const graded       = asg.submissions.filter(s => s.marks !== null).length
            const total        = asg.submissions.length
            const pendingCount = total - graded

            return (
              <div key={asg.id}
                className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">

                {/* Assignment Header */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold bg-brand-greenlight text-brand-green
                                         px-2.5 py-0.5 rounded-full">
                          {asg.section} · Batch 20{asg.batch}
                        </span>
                        <span className="text-xs text-gray-400">{asg.subject}</span>
                      </div>
                      <h3 className="font-sora font-semibold text-gray-900 text-lg">
                        {asg.title}
                      </h3>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-sora font-bold text-xl text-brand-blue">
                        /{asg.maxMarks}
                      </p>
                      <p className="text-xs text-gray-400">max marks</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} /> Due: {asg.dueDate}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FileText size={13} /> {total}/{asg.totalStudents} submitted
                    </span>
                    <span className={`font-semibold ${pendingCount>0?'text-yellow-600':'text-brand-green'}`}>
                      {pendingCount > 0 ? `${pendingCount} pending grading` : 'All graded ✓'}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-1">
                    <div className="h-full bg-brand-green rounded-full transition-all"
                         style={{width:`${(graded/total)*100}%`}} />
                  </div>
                  <p className="text-xs text-gray-400">{graded}/{total} submissions graded</p>

                  <button
                    onClick={() => setExpanded(p => ({...p,[asg.id]:!p[asg.id]}))}
                    className="mt-4 flex items-center gap-1.5 text-sm text-brand-blue hover:underline">
                    {isExpanded ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                    {isExpanded ? 'Hide' : 'View'} Submissions ({total})
                  </button>
                </div>

                {/* Submissions */}
                {isExpanded && (
                  <div className="border-t border-gray-100">
                    <div className="divide-y divide-gray-50">
                      {asg.submissions.map((sub,si) => {
                        const key      = `${asg.id}-${sub.roll}`
                        const gVal     = grades[key]    !== undefined ? grades[key]    : sub.marks ?? ''
                        const fVal     = feedbacks[key] !== undefined ? feedbacks[key] : sub.feedback ?? ''
                        const isSaved  = saved[key]

                        return (
                          <div key={si} className="p-5">
                            <div className="flex items-start justify-between gap-4 mb-3">
                              <div>
                                <p className="font-medium text-gray-800">{sub.name}</p>
                                <p className="text-xs text-gray-400 font-mono mt-0.5">
                                  {sub.roll} · Submitted {sub.submittedAt}
                                </p>
                              </div>
                              {sub.marks !== null && gVal === sub.marks && (
                                <span className="text-xs bg-green-100 text-green-700
                                                 font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                                  <CheckCircle2 size={11} /> Graded: {sub.marks}/{asg.maxMarks}
                                </span>
                              )}
                            </div>

                            <div className="flex gap-3 items-start">
                              <div className="flex-1">
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                  Feedback
                                </label>
                                <input
                                  value={fVal}
                                  onChange={e => handleGrade(asg.id, sub.roll, gVal, e.target.value)}
                                  placeholder="Write feedback for the student..."
                                  className="input-field text-sm py-2"
                                />
                              </div>
                              <div className="w-32">
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                  Marks /{asg.maxMarks}
                                </label>
                                <input type="number" min="0" max={asg.maxMarks}
                                  value={gVal}
                                  onChange={e => handleGrade(asg.id, sub.roll, e.target.value, fVal)}
                                  className="input-field text-sm py-2 text-center font-sora font-bold"
                                />
                              </div>
                              <div className="mt-5">
                                <button
                                  onClick={() => saveGrade(asg.id, sub.roll)}
                                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl
                                               text-xs font-semibold transition-all
                                               ${isSaved
                                                 ? 'bg-green-100 text-brand-green border border-green-200'
                                                 : 'bg-brand-blue text-white hover:bg-brand-bluedark'}`}>
                                  {isSaved ? <><CheckCircle2 size={12}/>Saved</> : <><Save size={12}/>Save</>}
                                </button>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </main>
      </div>
    </div>
  )
}