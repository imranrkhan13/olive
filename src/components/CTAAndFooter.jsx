import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function CTABanner() {
  const ref = useRef(null)
  const iv = useInView(ref, { once:true, margin:'-80px' })

  return (
    <section ref={ref} className="py-28 px-6 bg-cream relative overflow-hidden">
      {/* Concentric rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[160,280,400,520,640].map((s,i) => (
          <motion.div key={i} className="absolute rounded-full border border-g-300/20"
            style={{ width:s, height:s }}
            animate={{ scale:[1,1.04,1], opacity:[0.35,0.65,0.35] }}
            transition={{ duration:5+i, repeat:Infinity, delay:i*0.7 }}/>
        ))}
      </div>

      <div className="max-w-xl mx-auto text-center relative z-10">
        <motion.div
          className="inline-flex w-16 h-16 bg-g-900 rounded-2xl items-center justify-center mb-8 shadow-2xl shadow-g-950/30"
          initial={{ scale:0, rotate:-20 }} animate={iv?{scale:1,rotate:0}:{}}
          transition={{ type:'spring', stiffness:200, damping:15 }}
          whileHover={{ rotate:8, scale:1.08 }}>
          <svg width="28" height="28" viewBox="0 0 16 16" fill="none">
            <ellipse cx="8" cy="9" rx="3.5" ry="5" fill="#8ab85a"/>
            <ellipse cx="8" cy="9" rx="2" ry="3.2" fill="#c1d9a9"/>
            <rect x="7.2" y="3" width="1.6" height="3.5" rx="0.8" fill="#6a9048"/>
            <path d="M8 4.5 Q10.5 2 12 3.5" stroke="#557d34" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          </svg>
        </motion.div>

        <motion.h2
          className="text-[clamp(2.2rem,5vw,3.8rem)] font-black text-g-950 leading-[1.04] tracking-[-0.045em] mb-5"
          initial={{ opacity:0, y:20 }} animate={iv?{opacity:1,y:0}:{}} transition={{ delay:0.1 }}>
          Start eating cleaner<br/>today. It's free.
        </motion.h2>

        <motion.p className="text-[1rem] text-g-500 max-w-sm mx-auto mb-10 leading-relaxed"
          initial={{ opacity:0 }} animate={iv?{opacity:1}:{}} transition={{ delay:0.17 }}>
          Join 200K+ families who've transformed the way they shop and eat.
        </motion.p>

        <motion.div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center"
          initial={{ opacity:0, y:14 }} animate={iv?{opacity:1,y:0}:{}} transition={{ delay:0.23 }}>
          <motion.button
            className="flex items-center gap-2.5 bg-g-900 text-white font-bold text-[15px] px-8 py-4 rounded-xl shadow-xl shadow-g-950/25 font-sans"
            whileHover={{ backgroundColor:'#344d1f', scale:1.03, boxShadow:'0 20px 50px rgba(13,21,9,0.3)' }}
            whileTap={{ scale:0.97 }}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Download for iOS — Free
          </motion.button>
          <motion.button
            className="flex items-center gap-2 text-[14px] font-semibold text-g-500 hover:text-g-800 bg-transparent border-none cursor-pointer font-sans group transition-colors"
            whileHover={{ x:3 }}>
            Android coming soon
            <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </motion.button>
        </motion.div>
        <motion.p className="text-[11.5px] text-g-400 mt-5"
          initial={{ opacity:0 }} animate={iv?{opacity:1}:{}} transition={{ delay:0.38 }}>
          No credit card · Free plan forever · Cancel anytime
        </motion.p>
      </div>
    </section>
  )
}

const cols = {
  Product: ['Features','Pricing','Solutions','Restaurants','Food Scanner'],
  Company: ['About','Blog','Careers','Press','Partners'],
  Support: ['Help Center','Privacy Policy','Terms','Contact','Status'],
}

export function Footer() {
  return (
    <footer className="bg-white border-t border-g-100 px-6 pt-16 pb-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-g-900 flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><ellipse cx="8" cy="9" rx="3" ry="4.5" fill="#8ab85a"/><ellipse cx="8" cy="9" rx="1.5" ry="3" fill="#c1d9a9"/></svg>
              </div>
              <span className="font-bold text-g-950 text-[15px] tracking-[-0.025em]">olive</span>
            </div>
            <p className="text-[13.5px] text-g-400 leading-relaxed mb-5 max-w-[200px]">
              Helping families make smarter, healthier food choices every day.
            </p>
            <div className="flex flex-col gap-2">
              {[{icon:'🍎',l:'App Store'},{icon:'▶',l:'Google Play'}].map(({icon,l}) => (
                <motion.button key={l}
                  className="flex items-center gap-2 bg-g-950 text-white text-[12px] font-semibold px-3.5 py-2.5 rounded-xl font-sans w-fit"
                  whileHover={{ backgroundColor:'#436228', scale:1.02 }} whileTap={{ scale:0.97 }}>
                  <span>{icon}</span>{l}
                </motion.button>
              ))}
            </div>
          </div>
          {Object.entries(cols).map(([col,links]) => (
            <div key={col}>
              <h4 className="text-[11px] font-bold text-g-400 uppercase tracking-[0.1em] mb-4">{col}</h4>
              <ul className="list-none p-0 m-0 space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <motion.a href="#" className="text-[13.5px] text-g-500 no-underline font-normal block"
                      whileHover={{ color:'#0d1509', x:3 }} transition={{ duration:0.12 }}>
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-g-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-g-400">© 2025 Olive Health Inc. All rights reserved.</p>
          <p className="text-[11px] text-g-300 text-center">Recreation for assessment purposes only. Olive® trademark of its owner.</p>
        </div>
      </div>
    </footer>
  )
}
