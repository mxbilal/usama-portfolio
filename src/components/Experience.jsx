import { LuBriefcase, LuConstruction, LuRuler, LuLandmark } from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { experience } from "../data.js";

const jobIcons = [LuConstruction, LuLandmark, LuRuler];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuBriefcase}
            index="01"
            title="Site Experience"
            kicker="Trainee roles on live construction projects: supervision, estimation and quality control"
          />
        </Reveal>

        <div className="relative space-y-5 pl-0 sm:pl-8">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-3 top-6 hidden w-px bg-line sm:block"
          />
          {experience.map((job, i) => {
            const Icon = jobIcons[i % jobIcons.length];
            return (
              <Reveal key={job.period} delay={i * 0.08}>
                <article className="group relative rounded-2xl border border-line bg-card p-6 shadow-card transition-all hover:border-forest/40 sm:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-9 hidden h-3 w-3 rounded-full border-2 border-terracotta bg-base transition-colors group-hover:bg-terracotta sm:block"
                  />
                  <div className="flex flex-col gap-5 sm:flex-row sm:gap-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-terracotta/20 bg-terracotta-soft text-terracotta">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex rounded-md bg-surface px-2.5 py-1 font-mono text-xs font-medium text-forest">
                          {job.period}
                        </span>
                        <span className="text-sm font-medium text-slate">{job.place}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-xl font-bold text-ink sm:text-2xl">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 font-medium text-terracotta">{job.org}</p>
                      <ul className="mt-4 max-w-2xl space-y-2 text-slate">
                        {job.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
