import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'
import { ArrowLeft, Download, AlertTriangle, TrendingUp, BarChart2 } from 'lucide-react'

const SUBJECT_REPORT = [
  { subject:'DSA',  section:'07', avg:81, below75:12, below60:3 },
  { subject:'OS',   section:'07', avg:74, below75:28, below60:8 },
  { subject:'DBMS', section:'07', avg:88, below75:5,  below60:0 },
  { subject:'CN',   section:'07', avg:62, below75:41, below60:19},
  { subject:'TOC',  section:'07', avg:77, below75:18, below60:4 },
  { subject:'WT',   section:'07', avg:91, below75:3,  below60:0 },
]

export default function AdminReports() {
  const navigate = useNavigate()
  const [activeBatch, setActiveBatch] = useState('23')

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
            <h1 className="font-sora font-bold text-base text-gray-900">Reports</h1>
            <p className="text-xs text-gray-400">Attendance and marks reports</p>
          </div>
          <button className="btn-green text-sm px-4 py-2">
            <Download size={15}/> Export Excel
          </button>
        </header>

        <main className="flex-1 p-6 space-y-5">

          {/* Summary */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon:BarChart2,     label:'Overall Avg Attendance',  val:'78.2%', color:'blue'  },
              { icon:AlertTriangle, label:'Students Below 75%',      val:'445',   color:'yellow'},
              { icon:AlertTriangle, label:'Students Below 60%',      val:'34',    color:'red'   },
            ].map((c,i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm
                                       flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                                  ${c.color==='blue'  ?'bg-brand-bluelight text-brand-blue'   :
                                    c.color==='yellow'?'bg-yellow-50 text-yellow-500'         :
                                                       'bg-red-50 text-red-500'               }`}>
                  <c.icon size={18} />
                </div>
                <div>
                  <p className="font-sora font-bold text-xl text-gray-900">{c.val}</p>
                  <p className="text-xs text-gray-400">{c.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Subject-wise report */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
            <h3 className="font-sora font-semibold text-gray-900 mb-4">
              Subject-wise Attendance — Section 07 · Batch 20{activeBatch}
            </h3>
            <div className="space-y-3">
              {SUBJECT_REPORT.map((r,i) => (
                <div key={i}
                  className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="w-16 h-16 rounded-xl bg-white border border-gray-100
                                  flex items-center justify-center font-sora font-bold
                                  text-sm text-gray-700 shadow-sm flex-shrink-0">
                    {r.subject}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-gray-800">{r.subject}</span>
                      <span className={`font-sora font-bold text-base
                                         ${r.avg>=75?'text-brand-green':r.avg>=60?'text-yellow-600':'text-red-500'}`}>
                        {r.avg}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                      <div style={{width:`${r.avg}%`}}
                        className={`h-full rounded-full
                                     ${r.avg>=75?'bg-brand-green':r.avg>=60?'bg-yellow-400':'bg-red-500'}`} />
                    </div>
                    <div className="flex gap-4 text-xs">
                      <span className="text-yellow-600 font-medium">{r.below75} below 75%</span>
                      <span className="text-red-500 font-medium">{r.below60} below 60%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}