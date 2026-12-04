import { motion } from "framer-motion";
import {
  LuBadgeCheck,
  LuHardHat,
  LuCalculator,
  LuClipboardList,
  LuMapPin,
  LuArrowUpRight,
} from "react-icons/lu";
import { profile } from "../data.js";

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

const focus = [
  { icon: LuHardHat, label: "Site supervision" },
  { icon: LuClipboardList, label: "Quantity surveying" },
  { icon: LuCalculator, label: "Cost estimation" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:pb-24">
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fade}
            className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber-soft px-4 py-1.5 text-sm font-medium text-amber-deep"
          >
            <LuBadgeCheck size={16} aria-hidden="true" />
            PEC Registered Engineer · CIVIL/081975
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-6 font-display text-5xl font-extrabold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            Building what
            <br />
            lasts, costing it
            <br />
            right.
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate"
          >
            I'm <span className="font-semibold text-ink">Usama Alam</span>, a civil
            engineer from COMSATS University Islamabad with hands-on trainee
            experience on live construction projects — and published research on
            sustainable, cementless paving materials.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-7 flex flex-wrap gap-2.5"
          >
            {focus.map((f) => (
              <span
                key={f.label}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink shadow-card"
              >
                <f.icon size={16} className="text-amber" aria-hidden="true" />
                {f.label}
              </span>
            ))}
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-amber hover:shadow-glow"
            >
              Get in touch
              <LuArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#research"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-card px-7 py-3.5 font-semibold text-ink shadow-card transition-all hover:-translate-y-0.5 hover:border-amber hover:text-amber-deep"
            >
              See the research
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-64 sm:w-80"
        >
          <div
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-amber/25 via-transparent to-transparent"
            aria-hidden="true"
          />
          <img
            src="/usama.jpg"
            alt="Portrait of Usama Alam"
            className="relative w-full rounded-3xl object-cover shadow-lift"
          />
          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-card px-5 py-2.5 text-sm font-medium text-ink shadow-lift">
            <LuMapPin size={15} className="text-amber" aria-hidden="true" />
            Abbottabad, Pakistan
          </div>
        </motion.div>
      </div>
    </section>
  );
}
