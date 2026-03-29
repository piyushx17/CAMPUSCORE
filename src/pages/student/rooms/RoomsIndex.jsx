import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../../components/StudentSidebar'
import { ArrowLeft, BookOpen, ChevronRight,
         MessageSquare, FileText, Megaphone } from 'lucide-react'

const ROOMS = [
  { id:'dsa',  code:'DSA',  name:'Design & Analysis of Algorithms',
    teacher:'Dr. Sharma',   color:'blue',  unread:3, assignment:'Graph Assignment — Due Mar 20' },
  { id:'os',   code:'OS',   name:'Operating Systems',
    teacher:'Prof. Mishra', color:'green', unread:0, assignment:'Shell Script Lab — Due Mar 22' },
  { id:'dbms', code:'DBMS', name:'Database Management Systems',
    teacher:'Dr. Nanda',    color:'blue',  unread:1, assignment:'ER Diagram Task — Due Mar 25' },
  { id:'cn',   code:'CN',   name:'Computer Networks',
    teacher:'Dr. Rao',      color:'green', unread:5, assignment:'Subnetting Assignment — Due Mar 19' },
  { id:'toc',  code:'TOC',  name:'Theory of Computation',
    teacher:'Prof. Singh',  color:'blue',  unread:0, assignment:null },
  { id:'wt',   code:'WT',   name:'Web Technologies',
    teacher:'Ms. Priya',    color:'green', unread:2, assignment:'React Project — Due Mar 28' },
]

export default function RoomsIndex() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <StudentSidebar />

      <div className="ml-56 flex-1 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100
                           flex items-center gap-3 px-6 h-14">
          <button onClick={() => navigate('/dashboard/student')}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-all
                       text-gray-400 hover:text-gray-700">
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="font-sora font-bold text-base text-gray-900">Subject Rooms</h1>
            <p className="text-xs text-gray-400">Section 7 · CSE 3rd Year · 6 subjects</p>
          </div>
        </header>

        <main className="flex-1 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {ROOMS.map(room => (
              <div key={room.id}
                onClick={() => navigate(`/dashboard/student/rooms/${room.id}`)}
                className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5
                           hover:border-blue-100 hover:shadow-md transition-all
                           cursor-pointer group">

                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center
                                    font-sora font-bold text-sm
                                    ${room.color === 'blue'
                                      ? 'bg-brand-bluelight text-brand-blue'
                                      : 'bg-brand-greenlight text-brand-green'}`}>
                    {room.code}
                  </div>
                  {room.unread > 0 && (
                    <span className="bg-red-500 text-white text-[10px] font-bold
                                     w-5 h-5 rounded-full flex items-center justify-center">
                      {room.unread}
                    </span>
                  )}
                </div>

                <h3 className="font-sora font-semibold text-gray-900 mb-1">
                  {room.name}
                </h3>
                <p className="text-xs text-gray-400 mb-4">{room.teacher}</p>

                {/* 3 sub-rooms preview */}
                <div className="space-y-1.5 mb-4">
                  {[
                    { icon:Megaphone,    label:'Official Channel', color:'text-brand-blue' },
                    { icon:FileText,     label:'Assignments',      color:'text-brand-green' },
                    { icon:MessageSquare,label:'Discussion',        color:'text-gray-400' },
                  ].map(sub => (
                    <div key={sub.label}
                      className="flex items-center gap-2 text-xs text-gray-500">
                      <sub.icon size={11} className={sub.color} />
                      {sub.label}
                    </div>
                  ))}
                </div>

                {room.assignment && (
                  <div className="bg-yellow-50 border border-yellow-100 rounded-xl
                                  p-2.5 text-xs text-yellow-700 mb-3">
                    📋 {room.assignment}
                  </div>
                )}

                <div className={`flex items-center gap-1 text-xs font-medium
                                  opacity-0 group-hover:opacity-100 transition-opacity
                                  ${room.color === 'blue' ? 'text-brand-blue' : 'text-brand-green'}`}>
                  Open Room <ChevronRight size={12} />
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}