"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, MapPin, Search } from "lucide-react";

export default function HomeHero({ count, image, location }: { count: number; image: string; location: string }) {
  const reduce = useReducedMotion();
  return (
    <section className="hero-section hero-editorial">
      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.div className="eyebrow hero-kicker" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
            <span className="eyebrow-dot" /> PRE-OWNED VEHICLES <span className="kicker-divider">/</span> {location}
          </motion.div>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .68, delay: .06, ease: [.22, 1, .36, 1] }}>
            Find a vehicle that feels <em>right for you.</em>
          </motion.h1>
          <motion.p className="hero-description" initial={reduce ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .16 }}>
            Explore pre-owned cars, motorcycles and more. Compare the details, ask questions, and arrange a visit when you are ready.
          </motion.p>
          <motion.form action="/vehicles" className="hero-search" initial={reduce ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .24 }}>
            <Search size={19} />
            <input name="q" placeholder="Search Toyota, Honda, Vios…" aria-label="Search by brand or model" />
            <button className="button button-primary" type="submit">Search inventory <ArrowRight size={16} /></button>
          </motion.form>
          <motion.div className="hero-local-note" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .42, duration: .5 }}>
            <span className="hero-count-number">{count}</span>
            <span><strong>{count === 1 ? "vehicle currently listed" : "vehicles currently listed"}</strong><small>Check availability with the dealership.</small></span>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={reduce ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .12, ease: [.22, 1, .36, 1] }}>
          <div className="hero-image-frame">
            <Image src={image} alt="A pre-owned vehicle from the current showroom" fill priority sizes="(max-width: 900px) 100vw, 52vw" />
            <div className="hero-image-caption"><span>IN THE SHOWROOM</span><strong>Take a closer look</strong></div>
          </div>
          <div className="hero-photo-index"><span>01</span><i /> <span>VEHICLES WORTH EXPLORING</span></div>
          <div className="hero-location"><MapPin size={14} /><span>{location}</span></div>
        </motion.div>
      </div>
      <div className="hero-bottom-line"><span>EXPLORE · COMPARE · VISIT</span><Link href="/vehicles">VIEW AVAILABLE VEHICLES <ArrowRight size={13} /></Link></div>
    </section>
  );
}
