import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'
import { ArrowLeft, Send, Zap, CheckCircle2, Megaphone } from 'lucide-react'

const HISTORY = [
  { title:'Exam Schedule Released',   target:'All Batches', time:'Mar 15, 9:00 AM', read:28420, total:32770, type:'urgent'  },
  { title:'Holiday Notice — Holi',    target:'All Batches', time:'Mar 10, 2:00 PM', read:31200, total:32770, type:'general' },
  { title:'Section Allocation Opening',target:'Batch 2023', time:'Mar 5, 8:00 AM',  read:7890,  total:8150,  type:'info'    },
]

export default function AdminBroadcast() {
  const navigate = useNavigate()
  const [activeBatch, setActiveBatch] = useState('All')
  const [form, setForm] = useState({ title:'', body:'', target:'All Batches', priority:'general' })
  const [sent, setSent] = useState(false)

  function handleSend(e) {
    e.preventDefault()
    if (!form.title || !form.body) return
    setSent(true)
    setTimeout(() => { setSent(false); setForm({title:'',body:'',target:'All Batches',priority:'general'}) }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar activeBatch={activeBatch} setActiveBatch={setActiveBatch} />
      <div className="ml-56 flex-1 flex flex-col">

        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center gap-3 px-6 h-14">
          <button onClick={() => navigate('/dashboard/admin')}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-all text-gray-400 hover:text-gray-700">
            <ArrowLeft size={16} />
          </button>
          <div className="flex-1">
            <h1 className="font-sora font-bold text-base text-gray-900">Broadcast Center</h1>
            <p className="text-xs text-gray-400">Send announcements to students</p>
          </div>
        </header>

        <main className="flex-1 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {/* Compose */}
            <div>
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5 mb-5">
                <h3 className="font-sora font-semibold text-gray-900 mb-4">
                  New Broadcast
                </h3>
                <form onSubmit={handleSend} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                      Send To
                    </label>
                    <select className="input-field" value={form.target}
                      onChange={e=>setForm(p=>({...p,target:e.target.value}))}>
                      <option>All Batches</option>
                      <option>Batch 2022 (4th Year)</option>
                      <option>Batch 2023 (3rd Year)</option>
                      <option>Batch 2024 (2nd Year)</option>
                      <option>Batch 2025 (1st Year)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                      Priority
                    </label>
                    <div className="flex gap-2">
                      {[
                        {val:'general', label:'📢 General'},
                        {val:'important',label:'📌 Important'},
                        {val:'urgent',  label:'🚨 Urgent'},
                      ].map(p => (
                        <button key={p.val} type="button"
                          onClick={() => setForm(prev=>({...prev,priority:p.val}))}
                          className={`flex-1 text-xs font-semibold py-2 rounded-xl border transition-all
                                       ${form.priority===p.val
                                         ? 'bg-brand-blue text-white border-brand-blue'
                                         : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300'}`}>
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Title</label>
                    <input value={form.title} onChange={e=>setForm(p=>({...p,title:e.target.value}))}
                      placeholder="Broadcast title..." className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Message</label>
                    <textarea rows={5} value={form.body}
                      onChange={e=>setForm(p=>({...p,body:e.target.value}))}
                      placeholder="Write your message to students..."
                      className="input-field resize-none" />
                  </div>
                  <button type="submit"
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl
                                 font-semibold text-white text-sm transition-all
                                 ${sent
                                   ? 'bg-brand-green'
                                   : 'bg-brand-blue hover:bg-brand-bluedark'}`}>
                    {sent
                      ? <><CheckCircle2 size={16}/>Broadcast Sent!</>
                      : <><Send size={15}/>Send Broadcast</>}
                  </button>
                </form>
              </div>

              {/* Emergency */}
              <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Zap size={18} className="text-red-500" />
                  <h3 className="font-sora font-semibold text-red-700">Emergency Alert</h3>
                </div>
                <p className="text-xs text-red-600 mb-4 leading-relaxed">
                  Emergency alerts appear as a full-screen red banner for all 32,000+ students
                  immediately. Use only for genuine emergencies.
                </p>
                <button className="w-full bg-red-600 text-white font-semibold py-3 rounded-xl
                                   text-sm hover:bg-red-700 transition-all flex items-center
                                   justify-center gap-2">
                  <Zap size={15}/> Send Emergency Alert
                </button>
              </div>
            </div>

            {/* History */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
              <h3 className="font-sora font-semibold text-gray-900 mb-4">Broadcast History</h3>
              <div className="space-y-3">
                {HISTORY.map((h,i) => (
                  <div key={i}
                    className={`p-4 rounded-2xl border
                                 ${h.type==='urgent' ? 'border-red-100 bg-red-50' : 'border-gray-100 bg-gray-50'}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-sora font-semibold text-gray-900 text-sm">{h.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{h.target} · {h.time}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full
                                         ${h.type==='urgent'  ? 'bg-red-100 text-red-600'   :
                                           h.type==='info'    ? 'bg-blue-100 text-brand-blue' :
                                                                'bg-gray-200 text-gray-500'  }`}>
                        {h.type.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-green rounded-full"
                             style={{width:`${Math.round((h.read/h.total)*100)}%`}} />
                      </div>
                      <span className="text-xs text-gray-500 flex-shrink-0">
                        {h.read.toLocaleString()}/{h.total.toLocaleString()} read
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}