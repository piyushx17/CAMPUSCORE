import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'
import { ArrowLeft, Search, Upload, Download, Filter } from 'lucide-react'

const MOCK_STUDENTS = Array.from({length:20}, (_,i) => ({
  roll:    `230${String(51438+i).padStart(5,'0')}`,
  name:    ['Piyush Pandey','Rahul Mehta','Priya Singh','Aditya Kumar','Sneha Patel',
            'Rohan Gupta','Anjali Sharma','Vikas Joshi','Neha Das','Amit Roy',
            'Kavita Nair','Suresh Reddy','Divya Menon','Rajesh Iyer','Pooja Verma',
            'Kiran Rao','Deepak Singh','Meena Pillai','Arjun Nair','Sonia Gupta'][i],
  batch:   '23',
  section: [7,7,12,12,19,19,34,34,47,47,7,12,19,34,47,7,12,19,34,47][i],
  att:     Math.floor(Math.random()*40)+60,
  email:   `230${String(51438+i).padStart(5,'0')}@kiit.ac.in`,
}))

export default function AdminStudents() {
  const navigate = useNavigate()
  const [activeBatch, setActiveBatch] = useState('All')
  const [search,      setSearch]      = useState('')
  const [filter,      setFilter]      = useState('all')

  const filtered = MOCK_STUDENTS.filter(s => {
    const matchBatch  = activeBatch === 'All' || s.batch === activeBatch
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                        s.roll.includes(search)
    const matchFilter = filter === 'all'
      || (filter==='defaulter' && s.att < 75)
      || (filter==='critical'  && s.att < 60)
    return matchBatch && matchSearch && matchFilter
  })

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
            <h1 className="font-sora font-bold text-base text-gray-900">Student Manager</h1>
            <p className="text-xs text-gray-400">View, search and manage all students</p>
          </div>
          <button className="btn-outline text-xs px-3 py-2 flex items-center gap-1.5">
            <Upload size={13}/> Upload CSV
          </button>
          <button className="btn-green text-xs px-3 py-2 flex items-center gap-1.5">
            <Download size={13}/> Export
          </button>
        </header>

        <main className="flex-1 p-6 space-y-4">

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e=>setSearch(e.target.value)}
                placeholder="Search by name or roll number..."
                className="input-field pl-9" />
            </div>
            <div className="flex gap-2">
              {[
                { val:'all',       label:'All Students'  },
                { val:'defaulter', label:'Below 75%'     },
                { val:'critical',  label:'Below 60%'     },
              ].map(f => (
                <button key={f.val} onClick={() => setFilter(f.val)}
                  className={`text-xs font-semibold px-3 py-2 rounded-xl border transition-all
                               ${filter===f.val
                                 ? 'bg-brand-blue text-white border-brand-blue'
                                 : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-gray-100 bg-gray-50">
                  <tr>
                    {['Roll Number','Name','Batch','Section','Attendance','Email','Action'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500
                                             uppercase tracking-wider px-5 py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((s,i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-all">
                      <td className="px-5 py-3 font-mono text-xs text-gray-600">{s.roll}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-brand-bluelight text-brand-blue
                                          flex items-center justify-center font-bold text-[10px]">
                            {s.name.split(' ').map(n=>n[0]).join('')}
                          </div>
                          <span className="font-medium text-gray-800">{s.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-gray-500">20{s.batch}</td>
                      <td className="px-5 py-3 text-gray-500">Section {s.section<10?'0'+s.section:s.section}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div style={{width:`${s.att}%`}}
                              className={`h-full rounded-full
                                           ${s.att>=75?'bg-brand-green':s.att>=60?'bg-yellow-400':'bg-red-500'}`} />
                          </div>
                          <span className={`text-xs font-semibold
                                            ${s.att>=75?'text-brand-green':s.att>=60?'text-yellow-600':'text-red-500'}`}>
                            {s.att}%
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-xs text-gray-400 font-mono">{s.email}</td>
                      <td className="px-5 py-3">
                        <button className="text-xs text-brand-blue hover:underline">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 border-t border-gray-100 text-xs text-gray-400">
              Showing {filtered.length} students
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}