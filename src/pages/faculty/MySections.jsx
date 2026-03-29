import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FacultySidebar from '../../components/FacultySidebar'
import { ArrowLeft, Users, CheckSquare, FileText, ChevronRight } from 'lucide-react'

const BATCHES = [
  {
    batch:'23', year:'3rd Year', subject:'Design & Analysis of Algorithms (DSA)',
    sections:[
      { n:7,  students:98, avgAtt:81, pendingGrades:23 },
      { n:12, students:95, avgAtt:74, pendingGrades:18 },
      { n:19, students:100,avgAtt:88, pendingGrades:0  },
      { n:34, students:92, avgAtt:79, pendingGrades:31 },
      { n:47, students:97, avgAtt:83, pendingGrades:0  },
    ]
  },
  {
    batch:'24', year:'2nd Year', subject:'Design & Analysis of Algorithms (DSA)',
    sections:[
      { n:3,  students:96, avgAtt:85, pendingGrades:31 },
      { n:8,  students:99, avgAtt:77, pendingGrades:0  },
      { n:21, students:94, avgAtt:91, pendingGrades:0  },
    ]
  },
]

export default function MySections() {
  const navigate = useNavigate()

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
            <h1 className="font-sora font-bold text-base text-gray-900">My Sections</h1>
            <p className="text-xs text-gray-400">All sections you teach — grouped by batch</p>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-8">
          {BATCHES.map((b,bi) => (
            <div key={bi}>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-brand-greenlight border border-green-100 px-3 py-1.5 rounded-xl">
                  <span className="text-sm font-sora font-semibold text-brand-green">
                    Batch 20{b.batch} — {b.year}
                  </span>
                </div>
                <span className="text-xs text-gray-400">{b.subject}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {b.sections.map((s,si) => (
                  <div key={si}
                    className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5
                               hover:border-green-200 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-sora font-bold text-2xl text-gray-900">
                          Section {s.n < 10 ? '0'+s.n : s.n}
                        </h3>
                        <p className="text-xs text-gray-400 mt-0.5">{s.students} students enrolled</p>
                      </div>
                      <div className={`text-center px-3 py-2 rounded-xl
                                        ${s.avgAtt >= 75 ? 'bg-green-50' : 'bg-red-50'}`}>
                        <p className={`font-sora font-bold text-xl
                                        ${s.avgAtt >= 75 ? 'text-brand-green' : 'text-red-500'}`}>
                          {s.avgAtt}%
                        </p>
                        <p className="text-[10px] text-gray-400">avg att.</p>
                      </div>
                    </div>

                    {s.pendingGrades > 0 && (
                      <div className="bg-yellow-50 border border-yellow-100 rounded-xl
                                      px-3 py-2 mb-4 text-xs text-yellow-700 flex items-center gap-2">
                        <FileText size={12} />
                        {s.pendingGrades} submissions need grading
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate('/dashboard/faculty/attendance')}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2
                                   bg-brand-greenlight border border-green-100 text-brand-green
                                   text-xs font-semibold rounded-xl hover:border-brand-green transition-all">
                        <CheckSquare size={13} /> Attendance
                      </button>
                      <button
                        onClick={() => navigate('/dashboard/faculty/assignments')}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2
                                   bg-brand-bluelight border border-blue-100 text-brand-blue
                                   text-xs font-semibold rounded-xl hover:border-brand-blue transition-all">
                        <FileText size={13} /> Assignments
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  )
}