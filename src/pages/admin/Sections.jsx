import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'
import { ArrowLeft, Play, Square, Settings, Users, AlertTriangle } from 'lucide-react'

const BATCH_DATA = {
  '22': { year:'4th Year', sections:74, open:false, min:60, max:100 },
  '23': { year:'3rd Year', sections:82, open:true,  min:60, max:100 },
  '24': { year:'2nd Year', sections:83, open:false, min:60, max:100 },
  '25': { year:'1st Year', sections:89, open:false, min:60, max:100 },
}

function generateSections(count) {
  return Array.from({length:count}, (_,i) => {
    const max = 100
    const filled = Math.floor(Math.random()*45)+55
    return { n:i+1, filled, max, remaining:max-filled }
  })
}

export default function AdminSections() {
  const navigate = useNavigate()
  const [activeBatch, setActiveBatch] = useState('23')
  const [batchState,  setBatchState]  = useState(BATCH_DATA)
  const sections = generateSections(batchState[activeBatch]?.sections || 0)

  function toggleAllocation(batch) {
    setBatchState(p => ({
      ...p,
      [batch]: { ...p[batch], open: !p[batch].open }
    }))
  }

  const bd = batchState[activeBatch]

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
            <h1 className="font-sora font-bold text-base text-gray-900">Section Manager</h1>
            <p className="text-xs text-gray-400">
              Batch 20{activeBatch} · {bd?.year} · {bd?.sections} sections
            </p>
          </div>
          <button
            onClick={() => toggleAllocation(activeBatch)}
            className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl
                         transition-all ${bd?.open
                           ? 'bg-red-50 border border-red-100 text-red-600 hover:bg-red-100'
                           : 'bg-green-50 border border-green-100 text-brand-green hover:bg-green-100'}`}>
            {bd?.open
              ? <><Square size={14}/> Close Allocation Window</>
              : <><Play  size={14}/> Open Allocation Window</>}
          </button>
        </header>

        <main className="flex-1 p-6 space-y-5">

          {/* Status Banner */}
          <div className={`rounded-2xl p-4 flex items-center gap-4 border
                            ${bd?.open
                              ? 'bg-green-50 border-green-200'
                              : 'bg-gray-50 border-gray-200'}`}>
            <div className={`w-3 h-3 rounded-full flex-shrink-0
                              ${bd?.open ? 'bg-brand-green animate-pulse' : 'bg-gray-300'}`} />
            <div>
              <p className={`font-sora font-semibold text-sm
                              ${bd?.open ? 'text-green-800' : 'text-gray-600'}`}>
                Allocation window is {bd?.open ? 'OPEN' : 'CLOSED'} for Batch 20{activeBatch}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Students {bd?.open ? 'can currently' : 'cannot'} select their sections ·
                Min {bd?.min} / Max {bd?.max} students per section
              </p>
            </div>
            {!bd?.open && (
              <button onClick={() => toggleAllocation(activeBatch)}
                className="ml-auto btn-green text-xs px-4 py-2">
                Open Now →
              </button>
            )}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label:'Total Sections',  val:sections.length,                                             color:'blue'  },
              { label:'Available',       val:sections.filter(s=>s.filled<s.max).length,                  color:'green' },
              { label:'Full',            val:sections.filter(s=>s.filled>=s.max).length,                 color:'red'   },
              { label:'Avg Fill Rate',   val:Math.round(sections.reduce((s,x)=>s+x.filled,0)/(sections.length||1))+'%', color:'blue' },
            ].map((c,i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 text-center">
                <p className={`font-sora font-bold text-2xl
                                ${c.color==='blue'  ? 'text-brand-blue'  :
                                  c.color==='green' ? 'text-brand-green' : 'text-red-500'}`}>
                  {c.val}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{c.label}</p>
              </div>
            ))}
          </div>

          {/* Sections Grid */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
            <h3 className="font-sora font-semibold text-gray-900 mb-4">
              All Sections — Batch 20{activeBatch}
            </h3>
            <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-13 gap-2">
              {sections.map(s => {
                const pct   = (s.filled/s.max)*100
                const color = s.filled >= s.max ? 'red' : s.filled >= 85 ? 'yellow' : 'green'
                return (
                  <div key={s.n}
                    className={`bg-gray-50 border rounded-xl p-2.5 text-center
                                 ${color==='green'  ? 'border-green-100'  :
                                   color==='yellow' ? 'border-yellow-100' : 'border-red-100'}`}>
                    <p className="font-sora font-bold text-sm text-gray-800">
                      {s.n < 10 ? '0'+s.n : s.n}
                    </p>
                    <p className={`text-[10px] font-semibold mt-0.5
                                    ${color==='green'  ? 'text-brand-green' :
                                      color==='yellow' ? 'text-yellow-600'  : 'text-red-500'}`}>
                      {s.filled >= s.max ? 'FULL' : `${s.remaining}`}
                    </p>
                    <div className="h-1 bg-gray-200 rounded-full mt-1.5 overflow-hidden">
                      <div style={{width:`${pct}%`}}
                        className={`h-full rounded-full
                                     ${color==='green'  ? 'bg-brand-green' :
                                       color==='yellow' ? 'bg-yellow-400'  : 'bg-red-400'}`} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}