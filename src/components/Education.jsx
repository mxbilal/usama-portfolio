import { LuGraduationCap, LuSchool, LuLandmark, LuAward } from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { education, certifications } from "../data.js";

const eduIcons = [LuGraduationCap, LuSchool, LuLandmark];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuGraduationCap}
            index="04"
            title="Education"
            kicker="From DAE Civil Technology to a BSc in Civil Engineering"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-5">
            {education.map((e, i) => {
              const Icon = eduIcons[i % eduIcons.length];
              return (
                <Reveal key={e.degree} delay={i * 0.07}>
                  <div className="flex gap-5 rounded-2xl border border-line bg-card p-6 shadow-card transition-colors hover:border-forest/40 sm:gap-6 sm:p-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-forest/20 bg-forest-soft text-forest">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="inline-flex rounded-md bg-surface px-2.5 py-0.5 font-mono text-xs font-medium text-terracotta">
                        {e.period}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-bold text-ink sm:text-xl">
                        {e.degree}
                      </h3>
                      <p className="mt-0.5 font-medium text-slate">{e.school}</p>
                      {e.detail && (
                        <p className="mt-2 text-sm leading-relaxed text-slate">{e.detail}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.12}>
            <div className="h-full rounded-2xl border border-line bg-card p-6 shadow-card sm:p-7">
              <div className="mb-5 flex items-center justify-between border-b border-line/70 pb-3.5">
                <h3 className="font-display text-lg font-bold text-ink">
                  Certifications & Seminars
                </h3>
                <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-terracotta">
                  CREDENTIALS
                </span>
              </div>
              <ul className="space-y-4">
                {certifications.map((c) => (
                  <li key={c.name} className="flex gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-terracotta-soft text-terracotta">
                      <LuAward size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold text-forest">{c.year}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate">{c.name}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
