import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import FacultySidebar from '../../components/FacultySidebar'
import { ArrowLeft, Camera, Save, CheckCircle2, Globe, Link } from 'lucide-react'

const FACULTY = {
  name:'Dr. Sharma', id:'FAC-KIIT-2019',
  email:'sharma@kiit.ac.in', dept:'School of CSE',
  designation:'Associate Professor',
  subjects:['Design & Analysis of Algorithms'],
  batches:['23','24'],
  initials:'DS',
}

export default function FacultyProfile() {
  const navigate = useNavigate()
  const fileRef  = useRef(null)
  const [photo,  setPhoto]  = useState(null)
  const [saved,  setSaved]  = useState(false)
  const [form,   setForm]   = useState({
    displayName: FACULTY.name,
    bio:         '',
    github:      '',
    linkedin:    '',
    expertise:   '',
  })

  function handlePhoto(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => setPhoto(ev.target.result)
    reader.readAsDataURL(file)
  }

  function handleSave(e) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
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
          <div>
            <h1 className="font-sora font-bold text-base text-gray-900">Faculty Profile</h1>
            <p className="text-xs text-gray-400">Manage your profile and public links</p>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-3xl">
          <form onSubmit={handleSave} className="space-y-5">

            {/* Photo + Identity */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">
              <div className="flex items-start gap-6">
                <div className="flex flex-col items-center gap-3 flex-shrink-0">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-brand-green
                                    to-brand-greendark flex items-center justify-center
                                    overflow-hidden border-2 border-white shadow-md">
                      {photo
                        ? <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                        : <span className="font-sora font-bold text-3xl text-white">
                            {FACULTY.initials}
                          </span>
                      }
                    </div>
                    <button type="button" onClick={() => fileRef.current?.click()}
                      className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-green text-white
                                 rounded-xl flex items-center justify-center shadow-md
                                 hover:bg-brand-greendark transition-all">
                      <Camera size={14} />
                    </button>
                    <input ref={fileRef} type="file" accept="image/*"
                           className="hidden" onChange={handlePhoto} />
                  </div>
                  <p className="text-xs text-gray-400 text-center">
                    Click camera<br/>to upload photo
                  </p>
                </div>

                <div className="flex-1 grid grid-cols-2 gap-4">
                  {[
                    { label:'Faculty ID',    value:FACULTY.id           },
                    { label:'Department',    value:FACULTY.dept         },
                    { label:'Designation',   value:FACULTY.designation  },
                    { label:'Email',         value:FACULTY.email        },
                    { label:'Subjects',      value:FACULTY.subjects.join(', ') },
                    { label:'Teaching Batches', value:FACULTY.batches.map(b=>`20${b}`).join(', ') },
                  ].map(f => (
                    <div key={f.label}>
                      <p className="text-xs font-medium text-gray-400 mb-0.5">{f.label}</p>
                      <p className="font-medium text-gray-900 text-sm">{f.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Editable */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="font-sora font-semibold text-gray-900">Public Profile</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Display Name</label>
                <input value={form.displayName}
                  onChange={e => setForm(p=>({...p,displayName:e.target.value}))}
                  className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Bio / About <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <textarea rows={3} value={form.bio}
                  onChange={e => setForm(p=>({...p,bio:e.target.value}))}
                  placeholder="Research interests, teaching philosophy..."
                  className="input-field resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Expertise / Specialization <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input value={form.expertise}
                  onChange={e => setForm(p=>({...p,expertise:e.target.value}))}
                  placeholder="e.g. Algorithms, Graph Theory, Competitive Programming"
                  className="input-field" />
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 space-y-4">
              <div>
                <h3 className="font-sora font-semibold text-gray-900">Social Links</h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Optional — visible to students when they click your name in groups
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  GitHub URL <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <div className="relative">
                  <Globe size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input value={form.github}
                    onChange={e => setForm(p=>({...p,github:e.target.value}))}
                    placeholder="https://github.com/username"
                    className="input-field pl-9" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  LinkedIn URL <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <div className="relative">
                  <Link size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input value={form.linkedin}
                    onChange={e => setForm(p=>({...p,linkedin:e.target.value}))}
                    placeholder="https://linkedin.com/in/username"
                    className="input-field pl-9" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button type="submit" className="btn-green px-6 py-3">
                {saved ? <><CheckCircle2 size={16}/>Saved!</> : <><Save size={16}/>Save Profile</>}
              </button>
              {saved && (
                <span className="text-sm text-brand-green flex items-center gap-1">
                  <CheckCircle2 size={14}/> Changes saved
                </span>
              )}
            </div>
          </form>
        </main>
      </div>
    </div>
  )
}