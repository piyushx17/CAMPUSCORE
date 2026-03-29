import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'
import {
  ArrowLeft, ArrowRightLeft, Copy, CheckCircle2,
  Search, Clock, Info, AlertTriangle, History
} from 'lucide-react'

const MY_SECTION = 7
const ALL_SECTIONS = Array.from({ length: 52 }, (_, i) => i + 1)

// Students open to swapping (mock)
const SWAP_MATCHES = [
  { roll:'23051890', has:15, wants:7,  time:'5m ago'  },
  { roll:'23052201', has:23, wants:7,  time:'12m ago' },
  { roll:'23051112', has:31, wants:7,  time:'1h ago'  },
  { roll:'23053401', has:44, wants:7,  time:'2h ago'  },
]

const SWAP_HISTORY = [
  { date:'Mar 10, 2025', from:'Section 03', to:'Section 07',
    partner:'23051089', status:'completed' },
]

function SectionLabel(n) {
  return `Section ${n < 10 ? '0' + n : n}`
}

export default function SwapPortal() {
  const navigate  = useNavigate()

  // Generate code flow
  const [wantedSec,  setWantedSec]  = useState('')
  const [genCode,    setGenCode]    = useState(null)
  const [copied,     setCopied]     = useState(false)

  // Enter code flow
  const [enterCode,  setEnterCode]  = useState('')
  const [preview,    setPreview]    = useState(null)
  const [codeError,  setCodeError]  = useState('')
  const [swapDone,   setSwapDone]   = useState(false)

  // Open to swap toggle
  const [openToSwap, setOpenToSwap] = useState(false)

  // ── Generate Code ──
  function handleGenerate() {
    if (!wantedSec) return
    const code = 'SWP-' + Math.floor(100000 + Math.random() * 900000)
    setGenCode({ code, wanted: wantedSec, expires: '24 hours' })
    setCopied(false)
  }

  function handleCopy() {
    navigator.clipboard?.writeText(genCode.code).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  // ── Enter Code ──
  function handleVerify() {
    setCodeError('')
    const clean = enterCode.trim().toUpperCase()
    if (!clean.startsWith('SWP-') || clean.length !== 10) {
      setCodeError('Invalid code format. Should be SWP-XXXXXX')
      return
    }
    // Simulate: code is valid, preview the swap
    setPreview({ from: MY_SECTION, to: 15, partnerRoll: '23051890' })
  }

  function handleExecuteSwap() {
    setSwapDone(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <StudentSidebar />

      <div className="ml-56 flex-1 flex flex-col">

        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center gap-3 px-6 h-14">
          <button onClick={() => navigate('/dashboard/student')}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-all
                       text-gray-400 hover:text-gray-700">
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="font-sora font-bold text-base text-gray-900">
              Section Swap Portal
            </h1>
            <p className="text-xs text-gray-400">
              Swap your section with a willing partner — no office visit needed
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2 bg-green-50 border
                          border-green-200 text-brand-green text-xs font-semibold
                          px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-brand-green rounded-full animate-pulse" />
            Swap Window Open
          </div>
        </header>

        <main className="flex-1 p-6 space-y-5">

          {/* How it works banner */}
          <div className="bg-brand-bluelight border border-blue-100 rounded-2xl
                          p-4 flex items-start gap-3">
            <Info size={17} className="text-brand-blue flex-shrink-0 mt-0.5" />
            <p className="text-sm text-brand-blue leading-relaxed">
              <strong>How it works:</strong> Generate a swap code and share it with a
              student in your desired section. They enter the code and confirm.
              The swap executes instantly — both sections update simultaneously.
              Codes expire in 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

            {/* LEFT — My Status + Smart Finder */}
            <div className="space-y-5">

              {/* My Current Section */}
              <div className="bg-white border border-gray-100 rounded-2xl
                              shadow-sm p-5">
                <p className="text-xs font-semibold text-gray-400 uppercase
                               tracking-wider mb-3">My Current Section</p>
                <div className="text-center py-4">
                  <div className="font-sora font-extrabold text-5xl text-brand-blue mb-1">
                    {SectionLabel(MY_SECTION).replace('Section ', 'S')}
                  </div>
                  <p className="text-sm text-gray-400">72 students enrolled</p>
                  <p className="text-xs text-gray-300 mt-0.5">CSE · 3rd Year · 2025–26</p>
                </div>

                {/* Open to swap toggle */}
                <div className="flex items-center justify-between pt-3
                                border-t border-gray-100 mt-3">
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Open to swap requests
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Let others find and request you
                    </p>
                  </div>
                  <button
                    onClick={() => setOpenToSwap(!openToSwap)}
                    className={`relative w-11 h-6 rounded-full transition-all duration-200
                                ${openToSwap ? 'bg-brand-green' : 'bg-gray-200'}`}>
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full
                                     shadow-sm transition-all duration-200
                                     ${openToSwap ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                </div>
              </div>

              {/* Smart Finder */}
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Search size={15} className="text-brand-green" />
                  <p className="text-sm font-semibold text-gray-800">
                    Smart Swap Finder
                  </p>
                </div>
                <p className="text-xs text-gray-400 mb-3">
                  Students in other sections who want Section {MY_SECTION < 10 ? '0' + MY_SECTION : MY_SECTION}:
                </p>
                <div className="space-y-2">
                  {SWAP_MATCHES.map((m, i) => (
                    <div key={i}
                      className="flex items-center justify-between bg-gray-50
                                 border border-gray-100 rounded-xl p-3 hover:border-green-200
                                 transition-all cursor-pointer group">
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          Roll {m.roll}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          Has {SectionLabel(m.has)} · {m.time}
                        </p>
                      </div>
                      <button className="text-xs font-semibold text-brand-green
                                         bg-green-50 border border-green-100
                                         px-3 py-1.5 rounded-lg hover:bg-green-100
                                         transition-all">
                        Request
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — Generate + Enter Code */}
            <div className="lg:col-span-2 space-y-5">

              {/* Generate Code Card */}
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-11 h-11 bg-brand-bluelight text-brand-blue rounded-xl
                                  flex items-center justify-center flex-shrink-0">
                    <ArrowRightLeft size={20} />
                  </div>
                  <div>
                    <h3 className="font-sora font-semibold text-gray-900">
                      Generate a Swap Code
                    </h3>
                    <p className="text-sm text-gray-400 mt-0.5">
                      You want to leave your section. Pick where you want to go,
                      get a code, and share it with someone in that section.
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    I want to move to
                  </label>
                  <select
                    value={wantedSec}
                    onChange={e => { setWantedSec(e.target.value); setGenCode(null) }}
                    className="input-field">
                    <option value="">Select desired section...</option>
                    {ALL_SECTIONS
                      .filter(n => n !== MY_SECTION)
                      .map(n => (
                        <option key={n} value={n}>{SectionLabel(n)}</option>
                      ))}
                  </select>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!wantedSec}
                  className={`btn-primary w-full justify-center py-3
                               ${!wantedSec ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  Generate Swap Code
                </button>

                {/* Generated code display */}
                {genCode && (
                  <div className="mt-4 bg-gray-50 border border-gray-100 rounded-2xl p-5">
                    <p className="text-xs text-gray-400 mb-2 text-center">
                      Your swap code — valid for {genCode.expires}
                    </p>
                    <div className="flex items-center justify-between bg-white border
                                    border-gray-200 rounded-xl px-5 py-4 mb-3">
                      <span className="font-mono font-bold text-3xl tracking-widest
                                       text-brand-blue">
                        {genCode.code}
                      </span>
                      <button onClick={handleCopy}
                        className={`flex items-center gap-2 text-sm font-semibold
                                     px-3 py-2 rounded-xl transition-all
                                     ${copied
                                       ? 'bg-green-50 text-brand-green border border-green-200'
                                       : 'bg-brand-bluelight text-brand-blue border border-blue-100 hover:bg-blue-100'}`}>
                        {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                        {copied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <div className="flex items-start gap-2 text-xs text-gray-500">
                      <Clock size={12} className="mt-0.5 flex-shrink-0" />
                      Share this code with a student currently in{' '}
                      {SectionLabel(Number(genCode.wanted))} who wants to move to{' '}
                      {SectionLabel(MY_SECTION)}.
                      They paste it in the "Enter Code" section below to confirm.
                    </div>
                  </div>
                )}
              </div>

              {/* Enter Code Card */}
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-11 h-11 bg-brand-greenlight text-brand-green rounded-xl
                                  flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-sora font-semibold text-gray-900">
                      Enter a Swap Code
                    </h3>
                    <p className="text-sm text-gray-400 mt-0.5">
                      Your swap partner generated a code and shared it with you.
                      Enter it here to preview and confirm the swap.
                    </p>
                  </div>
                </div>

                {!swapDone ? (
                  <>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Swap Code
                      </label>
                      <input
                        value={enterCode}
                        onChange={e => {
                          setEnterCode(e.target.value.toUpperCase())
                          setCodeError('')
                          setPreview(null)
                        }}
                        placeholder="SWP-XXXXXX"
                        maxLength={10}
                        className="input-field font-mono text-lg tracking-widest
                                   placeholder:tracking-normal placeholder:text-sm"
                      />
                      {codeError && (
                        <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                          <AlertTriangle size={11} /> {codeError}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={handleVerify}
                      disabled={enterCode.length < 10}
                      className={`btn-green w-full justify-center py-3
                                   ${enterCode.length < 10 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                      Verify Code &amp; Preview Swap
                    </button>

                    {/* Preview */}
                    {preview && (
                      <div className="mt-4 border border-gray-100 rounded-2xl overflow-hidden">
                        <div className="bg-gray-50 px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-semibold text-gray-700">Swap Preview</p>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex-1 text-center">
                              <p className="text-xs text-gray-400 mb-1">You Give Up</p>
                              <div className="bg-red-50 border border-red-100 rounded-xl py-3 px-4">
                                <p className="font-sora font-bold text-xl text-red-500">
                                  {SectionLabel(preview.from)}
                                </p>
                              </div>
                            </div>
                            <div className="px-4">
                              <ArrowRightLeft size={20} className="text-gray-400" />
                            </div>
                            <div className="flex-1 text-center">
                              <p className="text-xs text-gray-400 mb-1">You Receive</p>
                              <div className="bg-green-50 border border-green-100 rounded-xl py-3 px-4">
                                <p className="font-sora font-bold text-xl text-brand-green">
                                  {SectionLabel(preview.to)}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 bg-green-50 border
                                          border-green-100 rounded-xl p-3 mb-4 text-xs text-brand-green">
                            <CheckCircle2 size={13} className="flex-shrink-0" />
                            Code valid · Both students eligible ·
                            Capacity check passed · Ready to execute
                          </div>

                          <div className="flex items-start gap-2 bg-yellow-50 border
                                          border-yellow-100 rounded-xl p-3 mb-4 text-xs text-yellow-700">
                            <AlertTriangle size={13} className="flex-shrink-0 mt-0.5" />
                            This swap is permanent. You will be moved to{' '}
                            {SectionLabel(preview.to)} immediately and cannot undo it
                            without another swap.
                          </div>

                          <button
                            onClick={handleExecuteSwap}
                            className="btn-green w-full justify-center py-3 text-base">
                            Confirm &amp; Execute Swap Now
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center
                                    justify-center mx-auto mb-4">
                      <CheckCircle2 size={32} className="text-brand-green" />
                    </div>
                    <h3 className="font-sora font-bold text-xl text-gray-900 mb-2">
                      Swap Complete! 🎉
                    </h3>
                    <p className="text-gray-500 text-sm mb-1">
                      You have been moved to
                    </p>
                    <p className="font-sora font-extrabold text-3xl text-brand-blue mb-4">
                      Section 15
                    </p>
                    <p className="text-xs text-gray-400 mb-6">
                      Your subject groups have been updated automatically.
                      Both you and your swap partner received a confirmation.
                    </p>
                    <button
                      onClick={() => navigate('/dashboard/student')}
                      className="btn-primary justify-center px-6">
                      Back to Dashboard →
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Swap History */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <History size={16} className="text-gray-400" />
              <h3 className="font-sora font-semibold text-gray-900">Swap History</h3>
            </div>
            {SWAP_HISTORY.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {['Date','From','To','Partner Roll','Status'].map(h => (
                        <th key={h}
                          className="text-left text-xs font-semibold text-gray-400
                                     uppercase tracking-wider pb-3 pr-6">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SWAP_HISTORY.map((s, i) => (
                      <tr key={i} className="border-b border-gray-50 last:border-0">
                        <td className="py-3 pr-6 text-gray-500">{s.date}</td>
                        <td className="py-3 pr-6 text-gray-700">{s.from}</td>
                        <td className="py-3 pr-6 text-gray-700">{s.to}</td>
                        <td className="py-3 pr-6 font-mono text-gray-600">{s.partner}</td>
                        <td className="py-3">
                          <span className="bg-green-100 text-green-700 text-xs
                                           font-semibold px-2.5 py-1 rounded-full">
                            {s.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">
                No swap history yet.
              </p>
            )}
          </div>

        </main>
      </div>
    </div>
  )
}