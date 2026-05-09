import { motion } from 'framer-motion'
import { Suspense, lazy } from 'react'
import PhoneMockup from './PhoneMockup'

const ThreeBackground = lazy(() => import('./ThreeBackground'))

const avatars = [
  { bg: '#8b9d5a', i: 'SM' }, { bg: '#c4956a', i: 'JR' },
  { bg: '#7a9f6e', i: 'PK' }, { bg: '#d4a876', i: 'AL' },
]

// Enhanced Spring Variants
const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 }
  }
}

const item = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  show: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 70, damping: 18 } 
  }
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden selection:bg-g-500/30"
      style={{ background: 'linear-gradient(160deg, #0d1509 0%, #192710 35%, #263a17 65%, #1a2c0f 100%)' }}>
      
      {/* 1. Background Layers */}
      <div className="absolute inset-0 pointer-events-none grain opacity-50" />
      
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(circle at 50% 50%, transparent 20%, rgba(10,15,7,0.6) 100%)'
      }}/>

      {/* Subtle Glowing Orb behind content */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-g-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* 2. Content Container */}
      <div className="relative z-10 flex-1 max-w-6xl mx-auto px-6 pt-24 lg:pt-16 pb-12 w-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center w-full">

          {/* ── Left Column ── */}
          <motion.div 
            variants={stagger} 
            initial="hidden" 
            animate="show"
            className="flex flex-col items-center lg:items-start text-center lg:text-left mt-10"
          >
            {/* Trust Badge */}
            <motion.div variants={item}
              className="inline-flex items-center gap-3 border border-white/10 bg-white/[0.05] backdrop-blur-md rounded-full py-2 pl-2 pr-5 mb-8 shadow-2xl shadow-black/20">
              <div className="flex -space-x-2">
                {avatars.map(({ bg, i: init }, i) => (
                  <div key={i} 
                    className="w-7 h-7 rounded-full border-2 border-[#15230d] flex items-center justify-center text-[9px] text-white font-bold shadow-lg"
                    style={{ background: bg }}>{init}</div>
                ))}
              </div>
              <span className="text-[13px] font-medium text-white/80 tracking-tight">
                Trusted by <span className="text-white font-bold">200K+ families</span>
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={item}
              className="text-[clamp(2.8rem,7vw,4.8rem)] font-black text-white leading-[1.05] lg:leading-[1.02] tracking-[-0.04em] mb-6">
              The Safest Way<br/>to Shop for<br/>
              <span className="relative inline-block mt-2">
                <span className="text-g-400">Groceries</span>
                <motion.svg 
                  className="absolute -bottom-2 left-0 w-full" 
                  viewBox="0 0 300 10" 
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }} 
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 1.2, ease: "easeInOut" }}
                >
                  <path d="M3 7 Q75 2 150 7 Q225 12 297 7" stroke="#8ab85a" strokeWidth="4" strokeLinecap="round"/>
                </motion.svg>
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p variants={item}
              className="text-lg md:text-xl text-white/50 leading-relaxed mb-10 max-w-md font-medium">
              Scan any food product and instantly eliminate harmful ingredients from your family's diet.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} className="flex flex-col sm:flex-row items-center gap-5 mb-14 w-full sm:w-auto">
              <motion.button
                className="group relative w-full sm:w-auto flex items-center justify-center gap-3 bg-g-600 text-white font-bold text-[16px] px-8 py-4 rounded-2xl overflow-hidden shadow-2xl shadow-g-950/40"
                whileHover={{ scale: 1.03, backgroundColor: '#557d34' }}
                whileTap={{ scale: 0.97 }}>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                Download for iOS
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.button>

              <motion.button
                className="flex items-center gap-2.5 text-[15px] font-bold text-white/70 hover:text-white transition-colors bg-transparent border-none cursor-pointer"
                whileHover={{ x: 5 }}>
                Watch demo
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={item}
              className="grid grid-cols-3 gap-8 sm:gap-12 pt-10 border-t border-white/10 w-full">
              {[
                ['200K+', 'Families'],
                ['50M+', 'Scans'],
                ['4.9★', 'App Store']
              ].map(([n, l]) => (
                <div key={l} className="group">
                  <div className="text-2xl sm:text-[1.6rem] font-black text-white leading-none tracking-tight group-hover:text-g-400 transition-colors">{n}</div>
                  <div className="text-[11px] uppercase tracking-widest text-white/30 mt-2 font-bold">{l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right Column: Phone ── */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            {/* Phone Float Animation */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <PhoneMockup />
            </motion.div>
            
            {/* Glow behind phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-g-500/10 blur-[80px] rounded-full pointer-events-none" />
          </motion.div>

        </div>
      </div>

      {/* Section Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none bg-gradient-to-t from-[#f8f5ee] to-transparent z-20" />
    </section>
  )
}