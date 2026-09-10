import { motion } from "framer-motion";
import heroImage from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="home" className="relative isolate min-h-[92vh] overflow-hidden bg-[#2C1D11]">
      <img
        src={heroImage}
        alt="Bridge and infrastructure construction site with structural engineering framework"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(230,81,0,0.42),transparent_30%),linear-gradient(90deg,rgba(27,18,13,0.9)_0%,rgba(27,18,13,0.74)_42%,rgba(27,18,13,0.4)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.10)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <div className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-white/10 bg-white/[0.02] lg:block" />

      <div className="mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-end px-6 pb-20 pt-32 sm:justify-center lg:px-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]"
          >
            <span className="h-1.5 w-1.5 bg-[#E65100]" />
            <span>JMV ENGINEERING INFRA</span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[9px] text-white/90">GST VERIFIED • EST. 2019</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="mt-6 text-[2.6rem] font-extrabold leading-[0.96] tracking-[-0.05em] text-white sm:text-6xl lg:text-[5.2rem]"
          >
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="block"
            >
              BUILDING TODAY.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
              className="mt-2 block text-white/85"
            >
              STRONGER TOMORROW.
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.42 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Civil construction, membrane waterproofing, industrial RCC designing, structural repair audits, and high-durability wall painting across Mumbai & Gujarat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="/projects"
              className="border border-[#E65100] bg-[#E65100] px-7 py-4 text-center text-sm font-semibold tracking-[0.12em] text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#2C1D11]"
            >
              EXPLORE OUR WORK
            </a>
            <a
              href="/contact"
              className="border border-white/25 bg-transparent px-7 py-4 text-center text-sm font-semibold tracking-[0.12em] text-white transition-colors duration-200 hover:bg-white/10"
            >
              GET IN TOUCH
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
