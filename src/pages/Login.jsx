import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  GraduationCap, BookOpen, Shield, Eye, EyeOff,
  ChevronRight, ArrowLeft, CheckCircle2, XCircle, Mail, Lock
} from 'lucide-react'
import { parseRollNumber, validatePassword, validateKIITEmail } from '../utils/rollParser'

const ROLES = [
  { id:'student', icon:GraduationCap, title:'Student',
    desc:'Sections, groups, attendance & assignments', color:'blue' },
  { id:'faculty', icon:BookOpen,      title:'Faculty',
    desc:'Classes, attendance, assignments & marks',   color:'green' },
  { id:'admin',   icon:Shield,        title:'Admin',
    desc:'Full access across all batches & departments', color:'blue' },
]

function PasswordStrength({ password }) {
  if (!password) return null
  const checks = [
    { label:'At least 8 characters',   pass: password.length >= 8 },
    { label:'1 uppercase letter (A–Z)', pass: /[A-Z]/.test(password) },
    { label:'1 number (0–9)',           pass: /[0-9]/.test(password) },
  ]
  return (
    <div className="mt-2 flex flex-col gap-1">
      {checks.map(c => (
        <div key={c.label} className="flex items-center gap-1.5">
          {c.pass
            ? <CheckCircle2 size={12} className="text-brand-green flex-shrink-0" />
            : <XCircle      size={12} className="text-gray-300     flex-shrink-0" />}
          <span className={`text-xs ${c.pass ? 'text-brand-green' : 'text-gray-400'}`}>
            {c.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Login() {
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState(null)
  const [step, setStep]     = useState('role')
  const [showPwd, setShowPwd]         = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading]         = useState(false)
  const [error, setError]             = useState('')
  const [parsedRoll, setParsedRoll]   = useState(null)
  const [otp, setOtp]                 = useState(['','','','','',''])

  const [form, setForm] = useState({
    rollNumber:'', facultyId:'', adminId:'',
    email:'', password:'', confirmPwd:'',
  })

  const activeRole = ROLES.find(r => r.id === selectedRole)

  function handleInput(e) {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    setError('')
    if (name === 'rollNumber') {
      setParsedRoll(value.length >= 2 ? parseRollNumber(value) : null)
    }
  }

  function handleOtpInput(val, idx) {
    const next = [...otp]
    next[idx] = val.replace(/\D/,'').slice(-1)
    setOtp(next)
    if (val && idx < 5) document.getElementById(`otp-${idx+1}`)?.focus()
  }

  function handleOtpKey(e, idx) {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0)
      document.getElementById(`otp-${idx-1}`)?.focus()
  }

  function validate() {
    if (!form.email)                      return 'Enter your KIIT email address'
    if (!validateKIITEmail(form.email))   return 'Only @kiit.ac.in email addresses are allowed'
    if (selectedRole === 'student') {
      if (!form.rollNumber) return 'Enter your roll number'
      const p = parseRollNumber(form.rollNumber)
      if (!p)        return 'Roll number must be 5–8 digits'
      if (p.error)   return p.message
    }
    if (selectedRole === 'faculty' && !form.facultyId) return 'Enter your Faculty ID'
    if (selectedRole === 'admin'   && !form.adminId)   return 'Enter your Admin ID'
    if (!form.password) return 'Enter your password'
    const pwdErr = validatePassword(form.password)
    if (pwdErr.length) return pwdErr[0]
    if (!form.confirmPwd)                        return 'Please re-enter your password'
    if (form.password !== form.confirmPwd)       return 'Passwords do not match'
    return null
  }

  function proceedToForm() {
    if (!selectedRole) { setError('Please select a role to continue'); return }
    setStep('form'); setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    const err = validate()
    if (err) { setError(err); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); setStep('otp') }, 1200)
  }

  function handleVerifyOtp(e) {
    e.preventDefault()
    if (otp.join('').length < 6) { setError('Enter the complete 6-digit OTP'); return }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      if (selectedRole === 'student')      navigate('/dashboard/student')
      else if (selectedRole === 'faculty') navigate('/dashboard/faculty')
      else                                 navigate('/dashboard/admin')
    }, 1000)
  }

  const btnColor = activeRole?.color === 'green'
    ? 'bg-brand-green hover:bg-brand-greendark'
    : 'bg-brand-blue hover:bg-brand-bluedark'

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-brand-blue
                      via-blue-700 to-brand-green flex-col justify-between p-12">
        <div>
          <div className="flex items-center gap-3 mb-16 cursor-pointer"
               onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center
                            justify-center backdrop-blur-sm">
              <GraduationCap size={20} className="text-white" />
            </div>
            <div>
              <span className="font-sora font-bold text-white text-lg block leading-tight">
                CampusCore
              </span>
              <span className="text-white/60 text-xs">KIIT University</span>
            </div>
          </div>

          <h1 className="font-sora font-extrabold text-4xl text-white leading-tight mb-5">
            Your academic<br />life, centralized.
          </h1>
          <p className="text-white/70 text-base leading-relaxed max-w-sm mb-10">
            Section allocation, groups, attendance, assignments,
            and direct messaging — all under one secure login.
          </p>
          <div className="flex flex-col gap-3">
            {['Live section seat counts — no more crashes',
              'Google Classroom-style subject rooms',
              'Attendance visible in real-time',
              'Swap sections without visiting the office',
              'Direct message teachers and CRs in-platform',
            ].map(f => (
              <div key={f} className="flex items-center gap-3 text-white/80 text-sm">
                <CheckCircle2 size={14} className="text-white/60 flex-shrink-0" />
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Batch panel */}
        <div>
          <p className="text-white/50 text-xs mb-3 uppercase tracking-wider font-semibold">
            Active Batches — Session 2025–26
          </p>
          <div className="grid grid-cols-4 gap-3">
            {[
              { prefix:'22', year:'4th Year', pass:'2026' },
              { prefix:'23', year:'3rd Year', pass:'2027' },
              { prefix:'24', year:'2nd Year', pass:'2028' },
              { prefix:'25', year:'1st Year', pass:'2029' },
            ].map(b => (
              <div key={b.prefix}
                   className="bg-white/10 rounded-xl p-3 backdrop-blur-sm
                              border border-white/10 text-center">
                <div className="font-sora font-bold text-white text-lg">{b.prefix}xx</div>
                <div className="text-white/70 text-xs mt-0.5">{b.year}</div>
                <div className="text-white/40 text-[10px] mt-0.5">Pass {b.pass}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-md">

          {step !== 'role' && (
            <button onClick={() => {
              if (step === 'otp') setStep('form')
              else { setStep('role'); setSelectedRole(null) }
              setError('')
            }} className="flex items-center gap-2 text-sm text-gray-400
                          hover:text-gray-700 mb-8 transition-colors">
              <ArrowLeft size={14} /> Back
            </button>
          )}

          <div className="mb-8">
            <h2 className="font-sora font-bold text-2xl text-gray-900 mb-1">
              {step === 'role' && 'Welcome to CampusCore'}
              {step === 'form' && `Login as ${activeRole?.title}`}
              {step === 'otp'  && 'Verify your identity'}
            </h2>
            <p className="text-gray-400 text-sm">
              {step === 'role' && 'Select your role to continue'}
              {step === 'form' && 'Enter your KIIT credentials'}
              {step === 'otp'  && 'Enter the 6-digit OTP sent to your college email'}
            </p>
          </div>

          {/* STEP 1 — ROLE */}
          {step === 'role' && (
            <div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {ROLES.map(role => (
                  <button key={role.id}
                    onClick={() => { setSelectedRole(role.id); setError('') }}
                    className={`relative flex flex-col items-center gap-3 p-5
                                rounded-2xl border-2 transition-all duration-200 text-center
                                ${selectedRole === role.id
                                  ? role.color === 'blue'
                                    ? 'border-brand-blue bg-brand-bluelight shadow-md'
                                    : 'border-brand-green bg-brand-greenlight shadow-md'
                                  : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'}`}>
                    {selectedRole === role.id && (
                      <CheckCircle2 size={16}
                        className={`absolute top-2.5 right-2.5
                                    ${role.color === 'blue' ? 'text-brand-blue' : 'text-brand-green'}`} />
                    )}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center
                                      ${selectedRole === role.id
                                        ? role.color === 'blue'
                                          ? 'bg-brand-blue text-white'
                                          : 'bg-brand-green text-white'
                                        : 'bg-gray-100 text-gray-400'}`}>
                      <role.icon size={22} />
                    </div>
                    <div>
                      <div className="font-sora font-semibold text-sm text-gray-900">
                        {role.title}
                      </div>
                      <div className="text-[11px] text-gray-400 mt-0.5 leading-snug">
                        {role.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

              <button onClick={proceedToForm}
                disabled={!selectedRole}
                className={`w-full py-3 rounded-xl font-semibold text-white text-base
                            flex items-center justify-center gap-2 transition-all
                            ${selectedRole ? btnColor : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                Continue as {selectedRole ? ROLES.find(r => r.id === selectedRole)?.title : '—'}
                <ChevronRight size={16} />
              </button>

              <p className="text-center text-xs text-gray-400 mt-5">
                Use your KIIT-issued credentials only. Unauthorised access is prohibited.
              </p>
            </div>
          )}

          {/* STEP 2 — FORM */}
          {step === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-5">

              {selectedRole === 'student' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Roll Number
                  </label>
                  <input name="rollNumber" value={form.rollNumber}
                    onChange={handleInput} placeholder="e.g. 23051438"
                    className="input-field font-mono" autoFocus maxLength={8} />
                  {parsedRoll && !parsedRoll.error && (
                    <div className="mt-2 flex items-center gap-2 bg-green-50
                                    border border-green-100 rounded-lg px-3 py-2">
                      <CheckCircle2 size={13} className="text-brand-green flex-shrink-0" />
                      <span className="text-xs text-brand-green font-medium">
                        {parsedRoll.yearLabel} · {parsedRoll.branch} ·
                        Batch {parsedRoll.batchTag} · {parsedRoll.semester}
                      </span>
                    </div>
                  )}
                  {parsedRoll?.error && (
                    <div className="mt-2 flex items-center gap-2 bg-red-50
                                    border border-red-100 rounded-lg px-3 py-2">
                      <XCircle size={13} className="text-red-500 flex-shrink-0" />
                      <span className="text-xs text-red-500">{parsedRoll.message}</span>
                    </div>
                  )}
                  {form.rollNumber && !parsedRoll && (
                    <p className="mt-1.5 text-xs text-gray-400">
                      Digits only, 5–8 digits, starting with 22–25
                    </p>
                  )}
                </div>
              )}

              {selectedRole === 'faculty' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Faculty ID</label>
                  <input name="facultyId" value={form.facultyId} onChange={handleInput}
                    placeholder="e.g. FAC-KIIT-2024" className="input-field font-mono" autoFocus />
                </div>
              )}

              {selectedRole === 'admin' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Admin ID</label>
                  <input name="adminId" value={form.adminId} onChange={handleInput}
                    placeholder="e.g. ADM-CSE-2024" className="input-field font-mono" autoFocus />
                </div>
              )}

              {/* KIIT Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  KIIT Email Address
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="email" type="email" value={form.email}
                    onChange={handleInput} placeholder="yourname@kiit.ac.in"
                    className="input-field pl-9" />
                </div>
                {form.email && !validateKIITEmail(form.email) && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <XCircle size={11} /> Only @kiit.ac.in addresses accepted
                  </p>
                )}
                {form.email && validateKIITEmail(form.email) && (
                  <p className="mt-1.5 text-xs text-brand-green flex items-center gap-1">
                    <CheckCircle2 size={11} /> Valid KIIT email
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="password" type={showPwd ? 'text' : 'password'}
                    value={form.password} onChange={handleInput}
                    placeholder="Min 8 chars, 1 uppercase, 1 number"
                    className="input-field pl-9 pr-10" />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                <PasswordStrength password={form.password} />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Re-enter Password
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="confirmPwd" type={showConfirm ? 'text' : 'password'}
                    value={form.confirmPwd} onChange={handleInput}
                    placeholder="Re-enter your password"
                    className="input-field pl-9 pr-10" />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {form.confirmPwd && form.password !== form.confirmPwd && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <XCircle size={11} /> Passwords do not match
                  </p>
                )}
                {form.confirmPwd && form.password === form.confirmPwd && form.password.length >= 8 && (
                  <p className="mt-1.5 text-xs text-brand-green flex items-center gap-1">
                    <CheckCircle2 size={11} /> Passwords match
                  </p>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-100 text-red-600
                                text-sm px-4 py-3 rounded-xl flex items-center gap-2">
                  <XCircle size={15} className="flex-shrink-0" /> {error}
                </div>
              )}

              <button type="submit" disabled={loading}
                className={`w-full py-3 rounded-xl font-semibold text-white text-base
                            flex items-center justify-center gap-2 transition-all
                            ${loading ? 'opacity-70 cursor-not-allowed' : ''} ${btnColor}`}>
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending OTP...</>
                ) : (
                  <>Send OTP to KIIT Email <ChevronRight size={16} /></>
                )}
              </button>

              <p className="text-xs text-gray-400 text-center">
                OTP will be sent to your @kiit.ac.in email. Valid for 10 minutes.
              </p>
            </form>
          )}

          {/* STEP 3 — OTP */}
          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp}>
              <div className="bg-brand-greenlight border border-green-100 rounded-2xl
                              p-4 mb-6 flex items-start gap-3">
                <CheckCircle2 size={18} className="text-brand-green flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-800">OTP sent to your KIIT email</p>
                  <p className="text-xs text-green-600 mt-0.5">{form.email} · Valid for 10 minutes</p>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                  Enter 6-digit OTP
                </label>
                <div className="flex gap-2.5 justify-center">
                  {otp.map((val, idx) => (
                    <input key={idx} id={`otp-${idx}`} type="text"
                      inputMode="numeric" maxLength={1} value={val}
                      onChange={e => handleOtpInput(e.target.value, idx)}
                      onKeyDown={e => handleOtpKey(e, idx)}
                      className={`w-12 h-14 text-center text-xl font-bold font-mono
                                   border-2 rounded-xl bg-white transition-all focus:outline-none
                                   ${val ? 'border-brand-blue bg-brand-bluelight text-brand-blue'
                                         : 'border-gray-200 text-gray-900'}
                                   focus:border-brand-blue`} />
                  ))}
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-100 text-red-600
                                text-sm px-4 py-3 rounded-xl mb-4 flex items-center gap-2">
                  <XCircle size={15} className="flex-shrink-0" /> {error}
                </div>
              )}

              <button type="submit" disabled={loading}
                className={`w-full py-3 rounded-xl font-semibold text-white text-base
                            flex items-center justify-center gap-2 transition-all
                            bg-brand-blue hover:bg-brand-bluedark
                            ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}>
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Verifying...</>
                ) : (
                  <>Verify & Enter CampusCore <ChevronRight size={16} /></>
                )}
              </button>

              <div className="text-center mt-4">
                <button type="button" className="text-sm text-brand-blue hover:underline">
                  Didn't receive OTP? Resend
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
