import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const reviews = [
  { name:'Sarah M.',  role:'Mom of 3, Toronto',       av:'SM', bg:'#8b9d5a', text:"Olive completely changed how I grocery shop. My kids have multiple food sensitivities — now I scan in seconds. Zero label anxiety at the store." },
  { name:'James R.',  role:'Fitness Coach, NYC',       av:'JR', bg:'#c4956a', text:"I recommend Olive to every single client. The ingredient transparency is unmatched. You can finally trust what goes in your body." },
  { name:'Priya K.',  role:'Registered Nutritionist',  av:'PK', bg:'#7a9f6e', text:"As a nutrition professional I'm genuinely impressed. Oliver's accuracy rivals what I know professionally, explained in a way anyone can grasp." },
  { name:'Marcus T.', role:'Dad of 2, London',         av:'MT', bg:'#6a9048', text:"Found out our 'healthy' granola had more sugar than a chocolate bar. Olive paid for itself on the very first shopping trip." },
  { name:'Lena W.',   role:'Allergy Parent, Berlin',   av:'LW', bg:'#d4a876', text:"My daughter has 6 food allergies. The allergen alerts have never once missed an ingredient. It is genuinely life-changing for our family." },
]

const Stars = () => (
  <div className="flex gap-0.5 mb-4">
    {[...Array(5)].map((_,i) => (
      <motion.svg key={i} className="w-4 h-4 fill-amber-400" viewBox="0 0 24 24"
        initial={{ scale:0, rotate:-20 }} animate={{ scale:1, rotate:0 }}
        transition={{ delay:i*0.06, type:'spring', stiffness:400 }}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </motion.svg>
    ))}
  </div>
)

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const iv = useInView(ref, { once:true, margin:'-80px' })

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a+1) % reviews.length), 4500)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="py-24 px-6 bg-g-950 relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[500px] h-[400px] rounded-full pointer-events-none opacity-70"
        style={{ background:'radial-gradient(circle, rgba(106,144,72,0.12) 0%, transparent 70%)' }}/>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] rounded-full pointer-events-none opacity-50"
        style={{ background:'radial-gradient(circle, rgba(174,197,148,0.07) 0%, transparent 70%)' }}/>

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <motion.div className="inline-flex items-center gap-2 bg-white/[0.07] border border-white/10 rounded-full px-3.5 py-1.5 mb-6"
              initial={{ opacity:0 }} animate={iv?{opacity:1}:{}}>
              <div className="w-1.5 h-1.5 rounded-full bg-g-400"/>
              <span className="text-[11.5px] font-semibold text-g-400 uppercase tracking-wide">What families say</span>
            </motion.div>
            <motion.h2 className="text-[clamp(1.9rem,4vw,2.8rem)] font-black text-white leading-[1.08] tracking-[-0.04em] mb-4"
              initial={{ opacity:0, y:20 }} animate={iv?{opacity:1,y:0}:{}} transition={{ delay:0.08 }}>
              200,000 families<br/>can't be wrong
            </motion.h2>
            <motion.p className="text-[15px] text-g-400 leading-relaxed mb-10"
              initial={{ opacity:0 }} animate={iv?{opacity:1}:{}} transition={{ delay:0.15 }}>
              Real people. Real scans. Real peace of mind at the grocery store.
            </motion.p>

            {/* Avatar selectors */}
            <div className="flex gap-3 mb-10">
              {reviews.map(({ av, bg, name }, i) => (
                <motion.button key={i} onClick={() => setActive(i)}
                  className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-[11px] text-white font-bold transition-all"
                  style={{ background:bg, borderColor: i===active?'white':'transparent', opacity: i===active?1:0.4 }}
                  whileHover={{ scale:1.12, opacity:1 }} whileTap={{ scale:0.9 }} title={name}>
                  {av}
                </motion.button>
              ))}
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-white/[0.08]">
              {[['200K+','Families'],['4.9★','App Store'],['50M+','Scans']].map(([n,l]) => (
                <div key={l}>
                  <div className="text-[1.8rem] font-black text-white leading-none tracking-[-0.04em]">{n}</div>
                  <div className="text-[12px] text-g-500 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: quote card */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div key={active}
                className="bg-white/[0.05] border border-white/[0.09] rounded-3xl p-8 backdrop-blur-sm"
                initial={{ opacity:0, y:20, scale:0.97 }}
                animate={{ opacity:1, y:0, scale:1 }}
                exit={{ opacity:0, y:-20, scale:0.97 }}
                transition={{ duration:0.3, ease:'easeOut' }}>
                <Stars />
                <p className="text-[1.05rem] text-white/70 leading-relaxed font-normal mb-8">
                  "{reviews[active].text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-[13px] text-white font-bold flex-shrink-0"
                    style={{ background:reviews[active].bg }}>
                    {reviews[active].av}
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-white">{reviews[active].name}</div>
                    <div className="text-[12px] text-g-500">{reviews[active].role}</div>
                  </div>
                  <div className="ml-auto">
                    <svg className="w-8 h-8 text-white/10" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2 mt-5">
              {reviews.map((_,i) => (
                <motion.button key={i} onClick={() => setActive(i)}
                  className="rounded-full border-none cursor-pointer p-0"
                  animate={{ width:i===active?24:8, backgroundColor:i===active?'#8ab85a':'rgba(255,255,255,0.2)' }}
                  style={{ height:8 }}/>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
