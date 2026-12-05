import { motion, useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber/15 blur-3xl"
        animate={reduce ? {} : { x: [0, -30, 0], y: [0, 24, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-amber/10 blur-3xl"
        animate={reduce ? {} : { x: [0, 28, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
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
            PEC Registered Engineer
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-6 font-display text-5xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            Building what
            <br />
            lasts, costing
            <br />
            it right
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate"
          >
            I'm <span className="font-semibold text-ink">Usama Alam</span>, a civil
            engineer from COMSATS University Islamabad with trainee experience on
            live construction projects and published research on cementless paving
            materials.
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
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-2 text-sm font-medium text-ink"
              >
                <f.icon size={16} className="text-amber-deep" aria-hidden="true" />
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
              className="inline-flex items-center gap-2 rounded-lg bg-ink px-7 py-3.5 font-medium text-white transition-colors hover:bg-amber-deep"
            >
              Get in touch
              <LuArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#research"
              className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-card px-7 py-3.5 font-medium text-ink transition-colors hover:border-amber-deep hover:text-amber-deep"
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
            aria-hidden="true"
            className="absolute -inset-3 animate-spinSlow rounded-[1.6rem] bg-[conic-gradient(from_0deg,#1F5FA8,transparent_40%,#1F5FA8_60%,transparent)] opacity-40 blur-md"
          />
          <motion.div
            animate={reduce ? {} : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.03, rotate: -1 }}
            className="relative"
          >
            <img
              src="/usama.jpg"
              alt="Portrait of Usama Alam"
              className="relative w-full rounded-2xl border-4 border-white object-cover shadow-lift"
            />
          </motion.div>
          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink shadow-card">
            <LuMapPin size={16} className="text-amber-deep" aria-hidden="true" />
            Abbottabad, Pakistan
          </div>
        </motion.div>
      </div>
    </section>
  );
}
