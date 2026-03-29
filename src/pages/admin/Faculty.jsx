import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'
import { ArrowLeft, Plus, UserCheck, BookOpen, Search } from 'lucide-react'

const FACULTY_LIST = [
  { id:'FAC-2019-001', name:'Dr. Sharma',   subject:'DSA',  sections:['07','12','19','34','47'], batches:['23','24'], email:'sharma@kiit.ac.in'   },
  { id:'FAC-2020-002', name:'Prof. Mishra', subject:'OS',   sections:['07','12','19'],           batches:['23'],      email:'mishra@kiit.ac.in'   },
  { id:'FAC-2018-003', name:'Dr. Nanda',    subject:'DBMS', sections:['07','19','34'],           batches:['23'],      email:'nanda@kiit.ac.in'    },
  { id:'FAC-2021-004', name:'Dr. Rao',      subject:'CN',   sections:['07','12','47'],           batches:['23'],      email:'rao@kiit.ac.in'      },
  { id:'FAC-2019-005', name:'Prof. Singh',  subject:'TOC',  sections:['07','34','47'],           batches:['23'],      email:'singh@kiit.ac.in'    },
  { id:'FAC-2022-006', name:'Ms. Priya',    subject:'WT',   sections:['07','12','19','34','47'],  batches:['23'],      email:'priya@kiit.ac.in'    },
]

export default function AdminFaculty() {
  const navigate     = useNavigate()
  const [activeBatch, setActiveBatch] = useState('All')
  const [search,      setSearch]      = useState('')

  const filtered = FACULTY_LIST.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.id.toLowerCase().includes(search.toLowerCase())
  )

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
            <h1 className="font-sora font-bold text-base text-gray-900">Faculty Manager</h1>
            <p className="text-xs text-gray-400">Assign faculty to sections and subjects</p>
          </div>
          <button className="btn-green text-sm px-4 py-2">
            <Plus size={15}/> Add Faculty
          </button>
        </header>

        <main className="flex-1 p-6 space-y-4">
          <div className="relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="Search faculty by name or ID..."
              className="input-field pl-9 max-w-md" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((f,i) => (
              <div key={i}
                className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5
                           hover:border-green-200 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-green
                                    to-brand-greendark flex items-center justify-center">
                      <span className="font-sora font-bold text-white text-sm">
                        {f.name.split(' ').map(n=>n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-sora font-semibold text-gray-900">{f.name}</h3>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">{f.id}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-brand-greenlight text-brand-green
                                   font-semibold px-2.5 py-1 rounded-full">
                    {f.subject}
                  </span>
                </div>

                <p className="text-xs text-gray-400 mb-2">{f.email}</p>

                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-500 mb-1.5">
                    Teaching Batches: {f.batches.map(b=>`20${b}`).join(', ')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {f.sections.map(s => (
                      <span key={s}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-lg font-mono">
                        S{s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button className="flex-1 btn-outline text-xs py-1.5 justify-center">
                    Edit Assignment
                  </button>
                  <button className="flex-1 text-xs py-1.5 px-3 bg-brand-bluelight
                                     text-brand-blue font-semibold rounded-xl border border-blue-100
                                     hover:border-brand-blue transition-all">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}