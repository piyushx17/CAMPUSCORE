import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'
import { ArrowLeft, Users, CheckCircle2, AlertCircle, Clock, Info } from 'lucide-react'

// Mock data — admin controls this in Phase 3
// allocationOpen: false = students see "window closed" screen
const ALLOCATION_OPEN = true
const CURRENT_SECTION = null  // null = not yet allocated

function generateSections() {
  return Array.from({ length: 52 }, (_, i) => {
    const n       = i + 1
    const max     = 100
    const filled  = Math.floor(Math.random() * 45) + 55
    const pct     = (filled / max) * 100
    const status  = filled >= max ? 'full' : filled >= 85 ? 'filling' : 'open'
    return { n, filled, remaining: max - filled, max, pct, status }
  })
}

const SECTIONS = generateSections()

const statusCfg = {
  open:    { dot:'bg-brand-green',  label:'Available',    bar:'bg-brand-green',  card:'border-gray-100 hover:border-green-300 hover:shadow-md cursor-pointer'  },
  filling: { dot:'bg-yellow-400',   label:'Filling Fast', bar:'bg-yellow-400',   card:'border-yellow-100 hover:border-yellow-400 hover:shadow-md cursor-pointer' },
  full:    { dot:'bg-red-400',      label:'Full',         bar:'bg-red-400',       card:'border-red-100 opacity-50 cursor-not-allowed' },
}

export default function SectionSelect() {
  const navigate = useNavigate()
  const [selected,    setSelected]    = useState(null)
  const [confirmed,   setConfirmed]   = useState(!!CURRENT_SECTION)
  const [modalOpen,   setModalOpen]   = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)

  function trySelect(sec) {
    if (sec.status === 'full' || confirmed) return
    setSelected(sec)
    setModalOpen(true)
  }

  function confirmSection() {
    setModalOpen(false)
    setSuccessOpen(true)
    setConfirmed(true)
  }

  const counts = {
    open:    SECTIONS.filter(s => s.status === 'open').length,
    filling: SECTIONS.filter(s => s.status === 'filling').length,
    full:    SECTIONS.filter(s => s.status === 'full').length,
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <StudentSidebar />

      <div className="ml-56 flex-1 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/dashboard/student')}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-all text-gray-400 hover:text-gray-700">
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="font-sora font-bold text-base text-gray-900">Section Allocation</h1>
              <p className="text-xs text-gray-400">Session 2025–2026 · CSE 3rd Year</p>
            </div>
          </div>
          {ALLOCATION_OPEN && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200
                            text-brand-green text-xs font-semibold px-3 py-1.5 rounded-full">
              <Clock size={12} />
              Window closes in: 47:23
            </div>
          )}
        </header>

        <main className="flex-1 p-6">

          {/* Window Closed State */}
          {!ALLOCATION_OPEN && (
            <div className="flex flex-col items-center justify-center h-96 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center
                              justify-center mb-4">
                <Clock size={28} className="text-gray-400" />
              </div>
              <h2 className="font-sora font-bold text-xl text-gray-900 mb-2">
                Allocation Window is Closed
              </h2>
              <p className="text-gray-500 text-sm max-w-md">
                The section allocation window is currently closed. Your administrator
                will open it when the new allocation cycle begins. You will receive a
                notification when it opens.
              </p>
              <button onClick={() => navigate('/dashboard/student')}
                className="mt-6 btn-primary">
                Back to Dashboard
              </button>
            </div>
          )}

          {/* Already allocated state */}
          {ALLOCATION_OPEN && confirmed && selected && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6
                            flex items-start gap-4">
              <CheckCircle2 size={22} className="text-brand-green flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-sora font-semibold text-green-800 mb-0.5">
                  You are allocated to Section {selected.n < 10 ? '0' + selected.n : selected.n}
                </h3>
                <p className="text-sm text-green-700">
                  Your section is locked in. To change it, use the Swap Portal.
                  Your subject groups have been unlocked.
                </p>
                <button onClick={() => navigate('/dashboard/student/swap')}
                  className="mt-3 btn-green text-xs px-4 py-2">
                  Go to Swap Portal →
                </button>
              </div>
            </div>
          )}

          {ALLOCATION_OPEN && (
            <>
              {/* Info bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div>
                  <p className="text-sm text-gray-500">
                    Choose one section. Confirm once — changes require the Swap Portal.
                    Min 60 · Max 100 students per section.
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs flex-shrink-0">
                  <span className="flex items-center gap-1.5 text-gray-500">
                    <span className="w-2 h-2 rounded-full bg-brand-green" />
                    Open ({counts.open})
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-500">
                    <span className="w-2 h-2 rounded-full bg-yellow-400" />
                    Filling ({counts.filling})
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-500">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    Full ({counts.full})
                  </span>
                </div>
              </div>

              {/* Sections grid */}
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-13 gap-2.5">
                {SECTIONS.map(sec => {
                  const cfg      = statusCfg[sec.status]
                  const isChosen = selected?.n === sec.n && confirmed
                  return (
                    <div key={sec.n}
                      onClick={() => trySelect(sec)}
                      className={`bg-white border rounded-xl p-3 text-center
                                   transition-all duration-200 relative
                                   ${isChosen
                                     ? 'border-brand-green bg-green-50 shadow-md ring-2 ring-green-200'
                                     : cfg.card}`}>
                      {isChosen && (
                        <CheckCircle2 size={12}
                          className="absolute top-1.5 right-1.5 text-brand-green" />
                      )}
                      <p className="font-sora font-bold text-sm text-gray-800">
                        {sec.n < 10 ? '0' + sec.n : sec.n}
                      </p>
                      <p className={`text-[10px] font-semibold mt-0.5
                                      ${sec.status === 'full'    ? 'text-red-400'     :
                                        sec.status === 'filling' ? 'text-yellow-500'  :
                                                                   'text-brand-green' }`}>
                        {sec.status === 'full' ? 'FULL' : `${sec.remaining} left`}
                      </p>
                      <div className="h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                        <div className={`h-full rounded-full ${cfg.bar}`}
                             style={{ width:`${sec.pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </>
          )}
        </main>
      </div>

      {/* Confirm Modal */}
      {modalOpen && selected && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50
                        flex items-center justify-center p-4"
             onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6"
               onClick={e => e.stopPropagation()}>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-brand-bluelight rounded-2xl flex items-center
                              justify-center mx-auto mb-3">
                <span className="font-sora font-extrabold text-2xl text-brand-blue">
                  {selected.n < 10 ? '0' + selected.n : selected.n}
                </span>
              </div>
              <h3 className="font-sora font-bold text-lg text-gray-900">
                Confirm Section {selected.n < 10 ? '0' + selected.n : selected.n}?
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                This is final. Changes require the Swap Portal.
              </p>
            </div>

            <div className="space-y-2 mb-5">
              {[
                { label:'Seats Remaining', value:`${selected.remaining} / ${selected.max}`, color: selected.remaining > 20 ? 'text-brand-green' : 'text-yellow-600' },
                { label:'Your Roll No',    value:'23051438',   color:'text-gray-700' },
                { label:'Branch',          value:'CSE',        color:'text-gray-700' },
                { label:'Academic Year',   value:'3rd Year',   color:'text-gray-700' },
              ].map(r => (
                <div key={r.label}
                  className="flex justify-between items-center py-2 border-b border-gray-50 text-sm">
                  <span className="text-gray-400">{r.label}</span>
                  <span className={`font-semibold ${r.color}`}>{r.value}</span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 bg-yellow-50 border border-yellow-100
                            rounded-xl px-3 py-2.5 mb-5 text-xs text-yellow-700">
              <Info size={13} className="flex-shrink-0 mt-0.5" />
              Section changes after confirmation require a valid swap partner
              via the Swap Portal.
            </div>

            <div className="flex gap-3">
              <button onClick={() => setModalOpen(false)} className="btn-outline flex-1 justify-center">
                Cancel
              </button>
              <button onClick={confirmSection} className="btn-primary flex-1 justify-center">
                Confirm Section
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {successOpen && selected && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50
                        flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center
                            justify-center mx-auto mb-4">
              <CheckCircle2 size={32} className="text-brand-green" />
            </div>
            <h3 className="font-sora font-bold text-xl text-gray-900 mb-2">
              Section Allocated! 🎉
            </h3>
            <p className="text-gray-500 text-sm mb-1">
              You have been successfully allocated to
            </p>
            <p className="font-sora font-extrabold text-3xl text-brand-blue mb-4">
              Section {selected.n < 10 ? '0' + selected.n : selected.n}
            </p>
            <p className="text-xs text-gray-400 mb-6">
              Your subject groups for Section {selected.n} have been unlocked.
              You'll find them in the Groups section.
            </p>
            <button onClick={() => { setSuccessOpen(false); navigate('/dashboard/student') }}
              className="btn-primary w-full justify-center">
              Go to Dashboard →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}