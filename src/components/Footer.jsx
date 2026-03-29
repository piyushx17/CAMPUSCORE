import { useState } from 'react'
import { GraduationCap, Mail, Phone, MapPin,
         ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Footer() {
  const [email, setEmail]       = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [subError, setSubError] = useState('')

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email) { setSubError('Enter your email address'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubError('Enter a valid email address'); return
    }
    setSubscribed(true)
    setSubError('')
  }

  return (
    <footer className="bg-gray-900 text-gray-300">

      {/* ── NEWSLETTER BANNER ── */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="bg-gradient-to-r from-brand-blue/20 to-brand-green/20
                          border border-white/10 rounded-2xl p-8
                          flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-md">
              <h3 className="font-sora font-bold text-white text-xl mb-2">
                Stay updated from the developers 📬
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Get notified about new CampusCore features, upcoming updates,
                release notes, and community announcements — straight to your inbox.
                No spam, only things that matter.
              </p>
            </div>

            {!subscribed ? (
              <form onSubmit={handleSubscribe}
                    className="flex flex-col sm:flex-row gap-3 w-full md:w-auto min-w-72">
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setSubError('') }}
                    placeholder="your@email.com"
                    className="w-full bg-white/10 border border-white/20 text-white
                               placeholder-gray-500 rounded-xl px-4 py-3 text-sm
                               focus:outline-none focus:border-brand-blue transition-all"
                  />
                  {subError && (
                    <p className="text-red-400 text-xs mt-1">{subError}</p>
                  )}
                </div>
                <button type="submit"
                        className="bg-brand-green hover:bg-brand-greendark text-white
                                   font-semibold px-5 py-3 rounded-xl text-sm
                                   transition-all flex items-center gap-2 whitespace-nowrap">
                  Subscribe <ArrowRight size={14} />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-3 bg-green-900/30 border
                              border-green-700/40 rounded-xl px-5 py-3">
                <CheckCircle2 size={18} className="text-brand-green flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-medium">You're subscribed!</p>
                  <p className="text-gray-400 text-xs">Updates will arrive in your inbox.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── MAIN FOOTER ── */}
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-blue
                              to-brand-green rounded-xl flex items-center justify-center">
                <GraduationCap size={20} className="text-white" />
              </div>
              <div>
                <span className="font-sora font-bold text-white block text-base leading-tight">
                  CampusCore
                </span>
                <span className="text-xs text-gray-400 block">KIIT University</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Built by students, for students. The centralized academic
              platform KIIT University deserves — serving 32,000+ students
              across 4 active batches.
            </p>
            <div className="flex gap-2 flex-wrap">
              {['NAAC A++', 'NIRF Ranked', 'Deemed University'].map(b => (
                <span key={b}
                      className="text-xs bg-gray-800 border border-gray-700
                                 text-gray-400 px-3 py-1 rounded-full">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h5 className="font-sora font-semibold text-white text-sm mb-4
                           uppercase tracking-wider">Platform</h5>
            {['Section Allocation', 'Swap Portal', 'Subject Rooms',
              'Attendance Tracker', 'College Calendar', 'Direct Messages'].map(item => (
              <a key={item} href="#"
                 className="block text-sm text-gray-400 hover:text-white
                            transition-colors mb-2.5">
                {item}
              </a>
            ))}
          </div>

          {/* Institution */}
          <div>
            <h5 className="font-sora font-semibold text-white text-sm mb-4
                           uppercase tracking-wider">Institution</h5>
            {['KIIT University', 'School of CSE', 'Academic Calendar',
              'Examination Cell', 'Placement Cell', 'Student Affairs'].map(item => (
              <a key={item} href="#"
                 className="block text-sm text-gray-400 hover:text-white
                            transition-colors mb-2.5">
                {item}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-sora font-semibold text-white text-sm mb-4
                           uppercase tracking-wider">Contact</h5>
            <div className="flex flex-col gap-3 mb-5">
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={14} className="mt-0.5 flex-shrink-0 text-brand-green" />
                <span>Campus 15, KIIT Deemed to be University,
                  Bhubaneswar, Odisha 751024</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Phone size={14} className="text-brand-green flex-shrink-0" />
                <span>1800-345-KIIT</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={14} className="text-brand-green flex-shrink-0" />
                <span>campuscore@kiit.ac.in</span>
              </div>
            </div>
            <div className="p-3 bg-gray-800 rounded-xl border border-gray-700">
              <p className="text-xs text-gray-400">Developer Support</p>
              <p className="text-sm text-white font-medium mt-0.5">Mon–Sat, 10AM–6PM</p>
            </div>
          </div>

        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row
                        justify-between items-center gap-2">
          <span className="text-xs text-gray-500">
            © 2025 CampusCore — Built at KIIT University, Bhubaneswar.
            All rights reserved.
          </span>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Changelog</a>
            <a href="#" className="hover:text-white transition-colors">Help Center</a>
          </div>
        </div>
      </div>

    </footer>
  )
}