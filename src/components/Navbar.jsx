import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, GraduationCap } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-brand-blue to-brand-green
                          rounded-xl flex items-center justify-center shadow-sm">
            <GraduationCap size={18} className="text-white" />
          </div>
          <div>
            <span className="font-sora font-bold text-base text-gray-900 block leading-tight">
              CampusCore
            </span>
            <span className="text-[10px] text-gray-400 leading-tight block">
              KIIT University
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          <a href="#features" className="text-sm text-gray-500 hover:text-gray-900
                                         px-4 py-2 rounded-lg hover:bg-gray-50 transition-all">
            Features
          </a>
          <a href="#about" className="text-sm text-gray-500 hover:text-gray-900
                                      px-4 py-2 rounded-lg hover:bg-gray-50 transition-all">
            About
          </a>
          <a href="#modules" className="text-sm text-gray-500 hover:text-gray-900
                                         px-4 py-2 rounded-lg hover:bg-gray-50 transition-all">
            Modules
          </a>
          <button
            onClick={() => navigate('/login')}
            className="ml-2 btn-primary"
          >
            Login to Portal
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-50"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-2">
          <a href="#features" className="text-sm text-gray-600 py-2 hover:text-brand-blue" onClick={() => setOpen(false)}>Features</a>
          <a href="#about" className="text-sm text-gray-600 py-2 hover:text-brand-blue" onClick={() => setOpen(false)}>About</a>
          <a href="#modules" className="text-sm text-gray-600 py-2 hover:text-brand-blue" onClick={() => setOpen(false)}>Modules</a>
          <button onClick={() => { navigate('/login'); setOpen(false) }}
            className="btn-primary w-full justify-center mt-1">
            Login to Portal
          </button>
        </div>
      )}
    </nav>
  )
}