import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[72vh] overflow-hidden bg-[#241C16] flex items-center"
    >
      {/* Background Project Photography */}
      <img
        src={heroImage}
        alt="Bridge and civil infrastructure engineering project by JMV Infra"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Subtle Dark Gradient Overlay for Maximum Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#17120E]/95 via-[#1F1713]/85 to-[#241C16]/65"
      />

      {/* Subtle Engineering Grid Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px]"
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-24 lg:px-10">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]"
          >
            <span className="h-1.5 w-1.5 bg-[#E65100]" />
            <span>JMV INFRA · ENGINEERING & INFRASTRUCTURE</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="mt-6 font-sans text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.75rem]"
          >
            <span className="block">BUILDING TODAY.</span>
            <span className="mt-1 block text-white/90">STRONGER TOMORROW.</span>
          </motion.h1>

          {/* Short Supporting Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg sm:leading-8"
          >
            JMV Infra delivers civil construction, infrastructure and engineering services across Mumbai, Ahmedabad and surrounding project locations.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              to="/projects"
              className="inline-flex items-center justify-center bg-[#E65100] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#BF360C]"
            >
              EXPLORE OUR WORK
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center border border-white/30 bg-white/5 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white/10"
            >
              GET IN TOUCH
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
