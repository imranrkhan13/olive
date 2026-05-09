import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    title: 'Instant Scanning',
    desc: 'Point and know. Our proprietary engine processes barcodes in under 100ms.',
    span: 'md:col-span-4',
    bg: 'bg-g-950',
    render: () => (
      <div className="absolute right-6 bottom-6 flex gap-2">
        {[1, 2, 3].map(i => (
          <motion.div
            key={i}
            className="w-1 h-8 bg-g-400/30 rounded-full"
            animate={{ height: [20, 40, 20] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    )
  },
  {
    title: 'Allergen Guard',
    desc: 'Automated flags for your specific profile.',
    span: 'md:col-span-2',
    bg: 'bg-[#EAE8E0]',
    dark: true
  },
  {
    title: 'Oliver AI',
    desc: 'A world-class nutritionist in your pocket, translating labels into plain English.',
    span: 'md:col-span-3',
    bg: 'bg-white',
    dark: true
  },
  {
    title: 'Alternatives',
    desc: 'If it’s bad, we find the upgrade. Instant swaps at your current store.',
    span: 'md:col-span-3',
    bg: 'bg-g-900',
  }
]

function FeatureCard({ f, i }) {
  const ref = useRef(null)
  const isView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: i * 0.1, ease: [0.21, 0.45, 0.32, 0.9] }}
      className={`relative overflow-hidden rounded-[2.5rem] p-10 min-h-[320px] flex flex-col justify-between ${f.span} ${f.bg} group`}
    >
      <div className="relative z-10">
        <h3 className={`text-2xl font-black tracking-tighter mb-4 ${f.dark ? 'text-g-950' : 'text-white'}`}>
          {f.title}
        </h3>
        <p className={`text-sm leading-relaxed max-w-[240px] font-medium ${f.dark ? 'text-g-600' : 'text-g-400'}`}>
          {f.desc}
        </p>
      </div>

      {f.render && f.render()}

      {/* Interactive hover glow */}
      <motion.div
        className="absolute inset-0 bg-g-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      />
    </motion.div>
  )
}

export default function FeaturesBrutal() {
  const headerRef = useRef(null)
  const headInView = useInView(headerRef, { once: true })

  return (
    <section className="bg-[#F6F5F0] py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Editorial Header */}
        <div ref={headerRef} className="relative mb-24">
          <motion.span
            className="text-g-400 font-bold uppercase tracking-[0.3em] text-[10px] block mb-8"
            animate={headInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
          >
            Features
          </motion.span>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="text-6xl lg:text-8xl font-black text-g-950 tracking-[-0.06em] leading-[0.85]">
              Everything <br />
              <span className="text-g-400">is visible.</span>
            </h2>
            <p className="text-lg text-g-500 max-w-sm font-medium leading-snug">
              We stripped away the marketing jargon to give you the raw data, powered by AI.
            </p>
          </div>
        </div>

        {/* The Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={i} f={f} i={i} />
          ))}
        </div>

        {/* Stats Ticker (Alternative Style) */}
        <div className="mt-24 pt-12 border-t border-g-200 flex flex-wrap gap-12">
          {[
            { label: 'Analysis Speed', val: '< 100ms' },
            { label: 'Data Points', val: '50M+' },
            { label: 'Accuracy Rate', val: '99.9%' }
          ].map((s, i) => (
            <div key={i}>
              <p className="text-[10px] font-black uppercase text-g-400 tracking-widest mb-2">{s.label}</p>
              <p className="text-3xl font-black text-g-950">{s.val}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}