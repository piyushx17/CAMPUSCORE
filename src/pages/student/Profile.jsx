import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'
import {
  Camera,
  User,
  Save,
  CheckCircle2,
  Globe,
  Link,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowLeft
} from 'lucide-react'

const STUDENT = {
  name:'Piyush Pandey', roll:'23051438', email:'23051438@kiit.ac.in',
  year:'3rd Year', section:'Section 7', branch:'CSE',
  batch:'2023–2027', semester:'Semester 5 & 6', session:'2025–2026',
}

export default function StudentProfile() {
  const navigate  = useNavigate()
  const fileRef   = useRef(null)

  const [photo, setPhoto] = useState(null)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    displayName: STUDENT.name,
    phone: '',
    bio: '',
    github: '',
    linkedin: '',
    hometown: '',
  })

  function handlePhoto(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => setPhoto(ev.target.result)
    reader.readAsDataURL(file)
  }

  function handleInput(e) {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))
    setSaved(false)
  }

  function handleSave(e) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <StudentSidebar />

      <div className="ml-56 flex-1 flex flex-col">

        {/* Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100 flex items-center gap-3 px-6 h-14">
          <button onClick={() => navigate('/dashboard/student')}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700">
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="font-sora font-bold text-base text-gray-900">My Profile</h1>
            <p className="text-xs text-gray-400">Manage your academic identity</p>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-4xl">
          <form onSubmit={handleSave} className="space-y-5">

            {/* Profile Card */}
            <div className="bg-white border rounded-2xl p-6">
              <div className="flex gap-6">

                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-green flex items-center justify-center overflow-hidden">
                    {photo
                      ? <img src={photo} className="w-full h-full object-cover" />
                      : <span className="text-white text-3xl font-bold">
                          {STUDENT.name.split(' ').map(n=>n[0]).join('')}
                        </span>}
                  </div>
                  <button type="button" onClick={() => fileRef.current?.click()}
                    className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-blue text-white rounded-xl flex items-center justify-center">
                    <Camera size={14} />
                  </button>
                  <input ref={fileRef} type="file" className="hidden" onChange={handlePhoto}/>
                </div>

                <div className="grid grid-cols-2 gap-4 flex-1">
                  <p><b>Roll:</b> {STUDENT.roll}</p>
                  <p><b>Branch:</b> {STUDENT.branch}</p>
                  <p><b>Year:</b> {STUDENT.year}</p>
                  <p><b>Section:</b> {STUDENT.section}</p>
                </div>

              </div>
            </div>

            {/* Inputs */}
            <div className="bg-white border rounded-2xl p-6 space-y-4">

              <div className="relative">
                <User size={15} className="absolute left-3 top-3 text-gray-400"/>
                <input name="displayName" value={form.displayName} onChange={handleInput}
                  className="input-field pl-9" placeholder="Name"/>
              </div>

              <div className="relative">
                <Mail size={15} className="absolute left-3 top-3 text-gray-400"/>
                <input value={STUDENT.email} disabled className="input-field pl-9 bg-gray-100"/>
              </div>

              <div className="relative">
                <Phone size={15} className="absolute left-3 top-3 text-gray-400"/>
                <input name="phone" value={form.phone} onChange={handleInput}
                  className="input-field pl-9" placeholder="Phone"/>
              </div>

              <div className="relative">
                <MapPin size={15} className="absolute left-3 top-3 text-gray-400"/>
                <input name="hometown" value={form.hometown} onChange={handleInput}
                  className="input-field pl-9" placeholder="Hometown"/>
              </div>

              {/* GitHub */}
              <div className="relative">
                <Globe size={15} className="absolute left-3 top-3 text-gray-400"/>
                <input name="github" value={form.github} onChange={handleInput}
                  className="input-field pl-9" placeholder="https://github.com/username"/>
              </div>

              {/* LinkedIn */}
              <div className="relative">
                <Link size={15} className="absolute left-3 top-3 text-gray-400"/>
                <input name="linkedin" value={form.linkedin} onChange={handleInput}
                  className="input-field pl-9" placeholder="https://linkedin.com/in/username"/>
              </div>

            </div>

            {/* Save */}
            <button type="submit" className="btn-primary flex items-center gap-2">
              {saved ? <CheckCircle2 size={16}/> : <Save size={16}/>}
              {saved ? 'Saved' : 'Save Profile'}
            </button>

          </form>
        </main>
      </div>
    </div>
  )
}