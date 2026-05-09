import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'

const products = [
  {
    emoji: '🥛', name: 'Organic Whole Milk', brand: 'Horizon Organic', score: 91, label: 'Excellent', sc: '#6a9048', sb: '#f0fdf4', st: '#15803d',
    oliver: 'Outstanding clean label. No hormones, additives, or artificial ingredients. Highly recommended.',
    bars: [{ l: 'Additives', v: 4, c: '#6a9048' }, { l: 'Sugars', v: 14, c: '#6a9048' }, { l: 'Nutrients', v: 92, c: '#6a9048' }, { l: 'Processing', v: 6, c: '#6a9048' }]
  },
  {
    emoji: '🍘', name: 'Fig & Olive Crackers', brand: 'Lesley Stowe', score: 46, label: 'Avoid', sc: '#ef4444', sb: '#fef2f2', st: '#dc2626',
    oliver: 'High in processed sugars and additives. Not ideal for children or frequent consumption.',
    bars: [{ l: 'Additives', v: 72, c: '#ef4444' }, { l: 'Sugars', v: 60, c: '#f59e0b' }, { l: 'Nutrients', v: 35, c: '#6a9048' }, { l: 'Processing', v: 68, c: '#ef4444' }]
  },
  {
    emoji: '🥣', name: 'Honey Granola Mix', brand: 'Nature Valley', score: 58, label: 'Caution', sc: '#d97706', sb: '#fffbeb', st: '#b45309',
    oliver: 'Moderate added sugars from honey. Occasional consumption is fine, cleaner alternatives exist.',
    bars: [{ l: 'Additives', v: 28, c: '#6a9048' }, { l: 'Sugars', v: 54, c: '#d97706' }, { l: 'Nutrients', v: 58, c: '#6a9048' }, { l: 'Processing', v: 38, c: '#d97706' }]
  },
]

export default function PhoneMockup() {
  const [active, setActive] = useState(0)
  const [scanning, setScanning] = useState(false)
  const p = products[active]

  // 3D Tilt Logic
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const switchProduct = (i) => {
    if (i === active || scanning) return
    setScanning(true)
    setTimeout(() => { setActive(i); setScanning(false) }, 800)
  }

  return (
    <div
      className="relative flex justify-center items-center perspective-1000 py-10"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0) }}
    >
      {/* Dynamic Background Glow */}
      <AnimatePresence>
        <motion.div
          key={p.sc}
          className="absolute inset-0 blur-[120px] opacity-20 pointer-events-none"
          initial={{ opacity: 0 }} animate={{ opacity: 0.2 }} exit={{ opacity: 0 }}
          style={{ background: `radial-gradient(circle, ${p.sc} 0%, transparent 70%)` }}
        />
      </AnimatePresence>

      {/* Floating UI Elements (Desktop Only) */}
      <div className="hidden xl:block">
        <motion.div
          className="absolute -left-32 top-20 w-48 z-20"
          animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-g-500/10 rounded-full flex items-center justify-center">🌿</div>
              <p className="text-[11px] font-bold text-g-950">Nutrient Dense</p>
            </div>
            <div className="space-y-1.5">
              <div className="h-1 w-full bg-g-100 rounded-full overflow-hidden">
                <motion.div animate={{ width: p.score + '%' }} className="h-full bg-g-500" />
              </div>
              <p className="text-[9px] text-g-400">Match found for your profile</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="absolute -right-32 bottom-32 w-48 z-20"
          animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <div className="bg-g-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs">🔬</span>
              <p className="text-[10px] font-bold uppercase tracking-widest text-g-400">AI Analysis</p>
            </div>
            <p className="text-[11px] leading-tight text-white/90">Verified by 12 independent lab studies for purity.</p>
          </div>
        </motion.div>
      </div>

      {/* Main Phone Frame */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative z-10 flex-shrink-0 w-[300px]"
        initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      >
        <div className="bg-g-950 rounded-[54px] p-[11px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.1)_inset]">
          <div className="rounded-[44px] overflow-hidden relative bg-[#F9F8F6] min-h-[620px] flex flex-col">

            {/* Camera/Laser Overlay */}
            <AnimatePresence>
              {scanning && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-0 z-40 pointer-events-none"
                >
                  <motion.div
                    className="h-[2px] w-full bg-gradient-to-r from-transparent via-g-400 to-transparent absolute shadow-[0_0_20px_rgba(138,184,90,0.8)]"
                    animate={{ top: ['0%', '100%', '0%'] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="absolute inset-0 bg-g-900/5 backdrop-blur-[2px]" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Status & Island */}
            <div className="pt-4 pb-2 px-8 flex justify-between items-center z-50">
              <span className="text-[12px] font-bold text-g-950">9:41</span>
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 bg-g-950 rounded-full flex items-center justify-center"
                animate={{ width: scanning ? 140 : 100, height: 32 }}
              >
                {scanning && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-1.5 h-1.5 rounded-full bg-g-400 animate-pulse mr-2" />}
                <span className="text-[10px] text-white font-bold">{scanning ? "Analyzing..." : ""}</span>
              </motion.div>
              <div className="flex gap-1.5">
                <div className="w-4 h-4 bg-g-950 rounded-full" />
              </div>
            </div>

            {/* App Content */}
            <div className="flex-1 px-5 pt-4">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-g-950 rounded-xl flex items-center justify-center">
                    <div className="w-2 h-4 bg-g-400 rounded-full" />
                  </div>
                  <span className="font-black text-sm tracking-tight">olive</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-g-100 flex items-center justify-center border border-g-200">🥗</div>
              </div>

              {/* Product Selectors */}
              <div className="flex gap-2.5 mb-6">
                {products.map((prod, i) => (
                  <button
                    key={i}
                    onClick={() => switchProduct(i)}
                    className={`flex-1 py-3 rounded-2xl flex flex-col items-center gap-2 border-2 transition-all ${active === i ? 'bg-white border-g-400 shadow-lg' : 'bg-g-50 border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <span className="text-2xl">{prod.emoji}</span>
                    <span className={`text-[10px] font-black ${active === i ? 'text-g-900' : 'text-g-400'}`}>{prod.score}</span>
                  </button>
                ))}
              </div>

              {/* Main Result Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                >
                  <div className="bg-white rounded-[24px] p-5 shadow-sm border border-g-100 mb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-[15px] font-black text-g-950 leading-tight">{p.name}</h3>
                        <p className="text-[11px] font-bold text-g-400 uppercase tracking-widest">{p.brand}</p>
                      </div>
                      <div className="text-2xl font-black text-g-950">{p.score}</div>
                    </div>

                    <div className="flex gap-1.5 mb-4">
                      {p.bars.map((b, i) => (
                        <div key={i} className="flex-1 h-1.5 bg-g-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }} animate={{ width: b.v + '%' }}
                            transition={{ delay: 0.3 + (i * 0.1), duration: 1 }}
                            style={{ background: b.c }} className="h-full"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="bg-g-950 rounded-2xl p-4 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-g-400" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-g-400">Oliver's Verdict</span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-g-100/90">{p.oliver}</p>
                    </div>
                    </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Fixed Footer */}
            <div className="p-5 bg-white border-t border-g-100">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-full bg-g-950 text-white py-4 rounded-2xl text-[12px] font-bold shadow-xl shadow-g-900/20"
              >
                View Better Alternatives
              </motion.button>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
)}