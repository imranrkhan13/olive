import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const steps = [
  { n: '01', icon: '📦', t: 'Pick up any product', d: 'Grab any packaged item off the shelf—food, snacks, or drinks. Anything with a barcode.', c: '#6a9048' },
  { n: '02', icon: '📱', t: 'Scan with Olive', d: 'Open the app and point your camera. Olive analyses every ingredient in milliseconds.', c: '#557d34' },
  { n: '03', icon: '🧠', t: 'Get your health score', d: 'Get a clear 0–100 score with a full breakdown of every nutritional concern.', c: '#436228' },
  { n: '04', icon: '✅', t: 'Shop with confidence', d: 'Cart it or leave it with total clarity. No more label anxiety or hidden surprises.', c: '#344d1f' },
]

function Step({ n, icon, t, d, c, i, isLast }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-30% 0px" })

  return (
    <motion.div
      ref={ref}
      className="flex gap-6 pb-20 last:pb-10 relative"
      initial={{ opacity: 0.3 }}
      whileInView={{ opacity: 1 }}
      viewport={{ margin: "-30% 0px" }}
    >
      {!isLast && (
        <div className="absolute left-[23px] top-[50px] bottom-0 w-[2px] bg-g-200/30">
          <motion.div
            className="w-full h-full origin-top bg-g-500/40"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1 }}
          />
        </div>
      )}

      <motion.div
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl z-10 bg-white border border-g-100 shadow-sm flex-shrink-0"
        animate={isInView ? { scale: 1.1, backgroundColor: '#fff', borderColor: c } : { scale: 1 }}
      >
        {icon}
      </motion.div>

      <div className="flex-1 pt-1">
        <span className="text-[11px] font-black uppercase tracking-[0.2em]" style={{ color: c }}>Step {n}</span>
        <h3 className="text-xl font-bold text-g-950 mt-1 mb-3">{t}</h3>
        <p className="text-g-500 text-base leading-relaxed max-w-md">{d}</p>
      </div>
    </motion.div>
  )
}

function ScoreCard() {
  const items = [
    { name: 'Organic Whole Milk', score: 91, c: '#6a9048', emoji: '🥛' },
    { name: 'Fig & Olive Crackers', score: 46, c: '#ef4444', emoji: '🍘' },
    { name: 'Honey Granola Mix', score: 58, c: '#d97706', emoji: '🥣' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="relative w-full mt-12"
    >
      {/* Decorative Glow */}
      <div className="absolute -inset-6 bg-g-400/10 blur-[80px] rounded-full pointer-events-none" />

      <div className="relative bg-white rounded-[2.5rem] border border-g-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-8 overflow-hidden">
        {/* Animated Laser Scan Effect */}
        <motion.div
          className="absolute left-0 right-0 h-[2px] bg-g-400/40 z-30"
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />

        <div className="flex items-center justify-between mb-8">
          <div>
            <h4 className="font-black text-g-950 text-lg tracking-tight">Live Analysis</h4>
            <p className="text-[11px] font-bold text-g-400 uppercase tracking-widest mt-1">AI Engine 3.4 v</p>
          </div>
          <div className="w-12 h-12 bg-g-950 rounded-2xl flex items-center justify-center shadow-lg">
            <div className="w-1.5 h-1.5 rounded-full bg-g-400 animate-pulse" />
          </div>
        </div>

        <div className="space-y-5">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-g-50 flex items-center justify-center text-xl shadow-inner">{item.emoji}</div>
              <div className="flex-1">
                <div className="flex justify-between items-end mb-1.5">
                  <p className="text-xs font-bold text-g-900">{item.name}</p>
                  <span className="text-[11px] font-black" style={{ color: item.c }}>{item.score}</span>
                </div>
                <div className="h-1.5 w-full bg-g-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.score}%` }}
                    transition={{ duration: 1.5, delay: 0.5 + (i * 0.1) }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.c }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-8 bg-g-50 text-g-900 font-bold py-4 rounded-2xl text-xs hover:bg-g-900 hover:text-white transition-all duration-300">
          View Detailed Breakdown →
        </button>
      </div>
    </motion.div>
  )
}

export default function HowItWorks() {
  return (
    <section className="py-32 px-6 bg-[#FAF9F6] relative overflow-hidden">
      <div className="absolute inset-0 grain opacity-[0.03] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left Column: STICKY VISUALS */}
          <div className="lg:sticky lg:top-24 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 bg-white border border-g-200 px-4 py-2 rounded-full mb-6 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-g-500 animate-pulse" />
              <span className="text-[10px] font-black text-g-600 uppercase tracking-[0.2em]">The Experience</span>
            </motion.div>

            <h2 className="text-4xl lg:text-6xl font-black text-g-950 leading-[1.1] tracking-tighter mb-6">
              Shop with <br /><span className="text-g-500">superpowers.</span>
            </h2>

            <p className="text-lg text-g-500 max-w-sm leading-relaxed font-medium mb-4">
              Olive turns your phone into a high-tech lab. Point, scan, and know exactly what's going into your body.
            </p>

            {/* ScoreCard is now a HERO element on the left */}
            <div className="hidden lg:block w-full">
              <ScoreCard />
            </div>
          </div>

          {/* Right Column: SCROLLING STEPS */}
          <div className="relative pt-10">
            <div className="flex flex-col">
              {steps.map((step, i) => (
                <Step key={i} {...step} i={i} isLast={i === steps.length - 1} />
              ))}
            </div>

            {/* On mobile, show the card at the end of the steps so it doesn't break flow */}
            <div className="lg:hidden mt-10">
              <ScoreCard />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}