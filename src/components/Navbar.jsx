import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'

const Logo = ({ dark }) => (
  <div className="flex items-center gap-2.5">
    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${dark ? 'bg-g-900' : 'bg-white/12 border border-white/20 backdrop-blur-sm'}`}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <ellipse cx="8" cy="9" rx="3" ry="4.5" fill="#8ab85a" />
        <ellipse cx="8" cy="9" rx="1.5" ry="3" fill="#c1d9a9" />
        <rect x="7.2" y="3.5" width="1.6" height="3" rx="0.8" fill="#6a9048" />
        <path d="M8 4.5 Q10 2.5 11.5 4" stroke="#557d34" strokeWidth="1" strokeLinecap="round" fill="none" />
      </svg>
    </div>
    <span className={`font-bold text-[15px] tracking-[-0.025em] transition-colors duration-300 ${dark ? 'text-g-950' : 'text-white'}`}>olive</span>
  </div>
)

const navLinks = ['Solutions', 'Features', 'Pricing', 'Blog', 'Restaurants']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()

  // Modern Framer Motion scroll listener (more performant)
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) setScrolled(true)
    else setScrolled(false)
  })

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'unset'
  }, [mobileOpen])

  return (
    <motion.header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
          ? 'bg-cream/96 backdrop-blur-xl border-b border-g-200/50 py-3 shadow-sm'
          : 'bg-transparent py-5'
        }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="no-underline relative z-[60]">
          <Logo dark={scrolled || mobileOpen} />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`text-[13.5px] font-medium px-4 py-2 rounded-lg transition-all duration-200 no-underline ${scrolled
                  ? 'text-g-500 hover:text-g-950 hover:bg-g-100'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button className={`text-[13.5px] font-medium transition-colors bg-transparent border-none cursor-pointer ${scrolled ? 'text-g-500 hover:text-g-950' : 'text-white/70 hover:text-white'
            }`}>
            Sign in
          </button>
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1.5 bg-g-600 hover:bg-g-700 text-white text-[13.5px] font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-g-950/10 transition-colors"
          >
            Get Olive
            <svg className="w-3.5 h-3.5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden relative z-[60] p-2 -mr-2 bg-transparent border-none cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
        >
          <div className="w-5 h-5 flex flex-col justify-center items-center">
            <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-0.5' : '-translate-y-1'} ${scrolled || mobileOpen ? 'bg-g-900' : 'bg-white'}`} />
            <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? 'opacity-0' : 'opacity-100'} ${scrolled || mobileOpen ? 'bg-g-900' : 'bg-white'}`} />
            <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1'} ${scrolled || mobileOpen ? 'bg-g-900' : 'bg-white'}`} />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[50] bg-white md:hidden overflow-hidden"
          >
            <div className="flex flex-col h-full pt-24 px-8 pb-10">
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + (i * 0.05) }}
                    key={link}
                    href="#"
                    className="text-2xl font-semibold text-g-900 py-3 no-underline border-b border-g-100"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link}
                  </motion.a>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-auto flex flex-col gap-4"
              >
                <button className="w-full text-center py-4 text-g-500 font-medium text-lg">
                  Sign in
                </button>
                <button className="w-full bg-g-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-g-600/20">
                  Get Olive →
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}