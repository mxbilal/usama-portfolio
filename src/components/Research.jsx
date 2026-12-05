import { motion } from "framer-motion";
import { LuFlaskConical, LuGauge, LuRecycle, LuLayers, LuBookOpen } from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { research } from "../data.js";

const statIcons = [LuGauge, LuRecycle, LuLayers];

export default function Research() {
  return (
    <section id="research" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuFlaskConical}
            index="02"
            title="Research"
            kicker="Final year design project, presented at CSCE '26: sustainable paving without cement"
          />
        </Reveal>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-forest-deep bg-forest text-white shadow-lift">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-terracotta/25 blur-3xl"
            />
            <div className="relative px-6 pb-2 pt-7 sm:px-10 sm:pt-10">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-white/90">
                CSCE &apos;26 · Paper ID 26-109
              </span>
              <h3 className="mt-4 max-w-3xl font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                {research.title}
              </h3>
              <p className="mt-2 text-sm text-white/75">{research.subtitle}</p>
            </div>

            <div className="relative grid gap-4 px-6 py-7 sm:grid-cols-3 sm:px-10">
              {research.stats.map((s, i) => {
                const Icon = statIcons[i % statIcons.length];
                return (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease: "easeOut" }}
                    className="rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm"
                  >
                    <Icon size={20} className="text-[#F5B08B]" aria-hidden="true" />
                    <p className="mt-3 font-display text-4xl font-bold tabular-nums tracking-tight text-white">
                      {s.value}
                      <span className="ml-1.5 text-base font-medium text-white/80">{s.unit}</span>
                    </p>
                    <p className="mt-1 text-sm text-white/75">{s.label}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="relative px-6 pb-7 sm:px-10 sm:pb-10">
              <p className="max-w-3xl leading-relaxed text-white/85">{research.description}</p>
              <div className="mt-6 flex gap-4 rounded-xl border border-white/15 bg-forest-deep/70 p-5">
                <LuBookOpen size={20} className="mt-0.5 shrink-0 text-[#F5B08B]" aria-hidden="true" />
                <div>
                  <p className="text-sm leading-relaxed text-white">{research.paper.citation}</p>
                  <p className="mt-1 text-sm text-white/70">{research.paper.venue}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
