import { motion, useReducedMotion } from "framer-motion";
import {
  LuBadgeCheck,
  LuHardHat,
  LuCalculator,
  LuClipboardList,
  LuMapPin,
  LuArrowUpRight,
  LuCompass,
} from "react-icons/lu";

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
    <section id="top" className="relative overflow-x-clip border-b border-line/80">
      <div className="relative mx-auto grid max-w-[88rem] items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:px-12 lg:pb-24 lg:pt-20">
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fade}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-forest-soft px-4 py-1.5 text-sm font-semibold text-forest">
              <LuBadgeCheck size={16} aria-hidden="true" />
              PEC Registered Engineer
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate">
              <LuCompass size={14} className="text-terracotta" aria-hidden="true" />
              34.1688° N · 73.2215° E
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-6 font-display text-[2.35rem] font-bold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-6xl xl:text-[4.35rem]"
          >
            Engr.{" "}
            <span className="relative inline-block text-forest">
              Usama Alam
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-2 rounded-full bg-terracotta/25"
              />
            </span>
          </motion.h1>

          <motion.h2
            custom={1.5}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-5 font-display text-xl font-medium text-terracotta sm:text-2xl"
          >
            Building what lasts, costing it right
          </motion.h2>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-5 max-w-xl text-lg leading-relaxed text-slate"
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
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink shadow-sm"
              >
                <f.icon size={16} className="text-terracotta" aria-hidden="true" />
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
              className="inline-flex items-center gap-2 rounded-xl bg-forest px-7 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-forest-deep"
            >
              Get in touch
              <LuArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#research"
              className="inline-flex items-center gap-2 rounded-xl border border-ink/20 bg-card px-7 py-3.5 font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta"
            >
              See the research
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-72 sm:w-[21rem]"
        >
          {/* Architectural offset frame behind portrait */}
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 bottom-3 left-3 rounded-2xl border-2 border-dashed border-terracotta/45"
          />
          <motion.div
            animate={reduce ? {} : { y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-2xl border border-line bg-card p-3 shadow-lift"
          >
            <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-wider text-slate">
              <span>SHEET 00 // PROFILE</span>
              <span className="text-forest">CSCE &apos;26</span>
            </div>
            <img
              src="/usama.jpg"
              alt="Portrait of Usama Alam"
              className="aspect-square w-full rounded-xl object-cover object-top"
            />
            <div className="mt-3 flex items-center justify-between rounded-xl bg-surface px-3.5 py-2.5 text-sm">
              <span className="flex items-center gap-2 font-medium text-ink">
                <LuMapPin size={15} className="text-terracotta" aria-hidden="true" />
                Abbottabad, Pakistan
              </span>
              <span className="font-mono text-xs font-medium text-forest">ACTIVE</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
