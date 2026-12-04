import {
  LuWrench,
  LuDraftingCompass,
  LuBuilding2,
  LuLayers,
  LuActivity,
  LuCalendarRange,
  LuRuler,
  LuClipboardList,
  LuTrendingUp,
  LuCalculator,
  LuNetwork,
  LuListChecks,
  LuFileSpreadsheet,
  LuFileText,
  LuPresentation,
  LuLanguages,
} from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

const groups = [
  {
    title: "Design & Analysis",
    items: [
      { icon: LuDraftingCompass, name: "AutoCAD" },
      { icon: LuBuilding2, name: "Revit" },
      { icon: LuLayers, name: "ETABS" },
      { icon: LuActivity, name: "SAP2000" },
      { icon: LuCalendarRange, name: "Primavera P6" },
    ],
  },
  {
    title: "Planning & Estimation",
    items: [
      { icon: LuRuler, name: "Quantity take-off" },
      { icon: LuClipboardList, name: "BOQ preparation" },
      { icon: LuTrendingUp, name: "Rate analysis" },
      { icon: LuCalculator, name: "Cost estimation" },
      { icon: LuNetwork, name: "WBS & resource planning" },
      { icon: LuListChecks, name: "Bar bending schedules" },
    ],
  },
  {
    title: "Office",
    items: [
      { icon: LuFileSpreadsheet, name: "Microsoft Excel" },
      { icon: LuFileText, name: "Word" },
      { icon: LuPresentation, name: "PowerPoint" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <SectionHeading
            icon={LuWrench}
            title="Tools & Skills"
            kicker="The software and methods behind the drawings, schedules, and estimates."
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-3">
          {groups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-lift sm:p-7">
                <h3 className="mb-5 font-display text-lg font-bold text-ink">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-3 rounded-xl bg-base px-4 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-amber-soft"
                    >
                      <item.icon size={18} className="shrink-0 text-amber" aria-hidden="true" />
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-line bg-card p-6 shadow-card sm:flex-row sm:items-center sm:gap-8 sm:p-7">
            <span className="flex items-center gap-2.5 font-display text-lg font-bold text-ink">
              <LuLanguages size={20} className="text-amber" aria-hidden="true" />
              Languages
            </span>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-slate">
              {profile.languages.map((l) => (
                <li key={l.name}>
                  <span className="font-semibold text-ink">{l.name}</span> — {l.level}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
