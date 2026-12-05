import {
  LuWrench,
  LuRuler,
  LuClipboardList,
  LuTrendingUp,
  LuCalculator,
  LuNetwork,
  LuListChecks,
  LuLanguages,
} from "react-icons/lu";
import { useState } from "react";
import { SiAutocad, SiAutodeskrevit } from "react-icons/si";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

// Logo tile fallback: brand colour + letters when no official logo file loads.
function Tile({ bg, text, size = 38 }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-lg font-display font-bold text-white shadow-sm"
      style={{ background: bg, width: size, height: size, fontSize: text.length > 2 ? 11 : 17 }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}

function Logo({ item }) {
  const [failed, setFailed] = useState(false);
  if (item.logo && !failed) {
    return (
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg shadow-sm ring-1 ring-line ${
          item.logoBg ? "bg-white p-1.5" : ""
        }`}
      >
        <img
          src={item.logo}
          alt=""
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }
  if (item.brandIcon) {
    const I = item.brandIcon;
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-line">
        <I size={22} color={item.color} aria-hidden="true" />
      </span>
    );
  }
  if (item.tile) return <Tile bg={item.tile.bg} text={item.tile.text} />;
  const I = item.icon;
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-soft text-forest">
      <I size={18} aria-hidden="true" />
    </span>
  );
}

const groups = [
  {
    title: "Design & Analysis",
    tag: "CAD / BIM / SCHEDULING",
    items: [
      { brandIcon: SiAutocad, color: "#E51050", name: "AutoCAD" },
      { brandIcon: SiAutodeskrevit, color: "#186BFF", name: "Revit" },
      { tile: { bg: "#1F3A5F", text: "ETABS" }, name: "ETABS", logo: "/etabs.png", logoBg: true },
      { tile: { bg: "#2B6CB0", text: "SAP" }, name: "SAP2000", logo: "/sap2000.jpg", logoBg: true },
      { tile: { bg: "#C74634", text: "P6" }, name: "Primavera P6", logo: "/primavera.png" },
    ],
  },
  {
    title: "Planning & Estimation",
    tag: "FIELD & COST CONTROL",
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
    tag: "MICROSOFT 365",
    items: [
      { tile: { bg: "#107C41", text: "X" }, name: "Microsoft Excel", logo: "/excel.svg", logoBg: true },
      { tile: { bg: "#185ABD", text: "W" }, name: "Microsoft Word", logo: "/word.svg", logoBg: true },
      {
        tile: { bg: "#C43E1C", text: "P" },
        name: "Microsoft PowerPoint",
        logo: "/powerpoint.svg",
        logoBg: true,
      },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuWrench}
            index="03"
            title="Tools & Skills"
            kicker="The software and methods behind the drawings, schedules and estimates"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-3">
          {groups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-card p-6 shadow-card sm:p-7">
                <div className="mb-5 flex items-center justify-between gap-2 border-b border-line/70 pb-3.5">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-terracotta">
                    {group.tag}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-3.5 rounded-xl border border-transparent bg-surface/75 px-3.5 py-2.5 text-[15px] font-medium text-ink transition-all hover:border-forest/25 hover:bg-forest-soft/60"
                    >
                      <Logo item={item} />
                      <span>{item.name}</span>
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
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-terracotta-soft text-terracotta">
                <LuLanguages size={18} aria-hidden="true" />
              </span>
              Languages
            </span>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-slate">
              {profile.languages.map((l) => (
                <li key={l.name}>
                  <span className="font-semibold text-ink">{l.name}</span> · {l.level}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
