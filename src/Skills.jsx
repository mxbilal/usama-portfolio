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

// Logo tile: brand colour + letters (used where no official icon is bundled).
// To use an official logo image instead, put the file in public/logos/ and set
// logoName: "etabs" on that item below.
function Tile({ bg, text, size = 36 }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-md font-display font-bold text-white"
      style={{ background: bg, width: size, height: size, fontSize: text.length > 2 ? 11 : 17 }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}

// Looks for the logo in /logos/ first, then straight in /public, trying common extensions.
function candidates(base) {
  const exts = ["png", "jpg", "jpeg", "webp", "svg"];
  return exts.flatMap((e) => [`/logos/${base}.${e}`, `/${base}.${e}`]);
}

function Logo({ item }) {
  const [idx, setIdx] = useState(0);
  const list = item.logoName ? candidates(item.logoName) : [];
  const failed = idx >= list.length;
  // If the logo file is not uploaded yet, fall back to the tile below.
  if (item.logoName && !failed) {
    return (
      <img
        src={list[idx]}
        alt=""
        onError={() => setIdx((i) => i + 1)}
        className="h-9 w-9 shrink-0 rounded-md object-contain"
      />
    );
  }
  if (item.brandIcon) {
    const I = item.brandIcon;
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white shadow-sm ring-1 ring-line">
        <I size={22} color={item.color} aria-hidden="true" />
      </span>
    );
  }
  if (item.tile) return <Tile bg={item.tile.bg} text={item.tile.text} />;
  const I = item.icon;
  return <I size={18} className="shrink-0 text-amber-deep" aria-hidden="true" />;
}

const groups = [
  {
    title: "Design & Analysis",
    items: [
      { brandIcon: SiAutocad, color: "#E51050", name: "AutoCAD" },
      { brandIcon: SiAutodeskrevit, color: "#186BFF", name: "Revit" },
      { tile: { bg: "#1F3A5F", text: "ETABS" }, name: "ETABS", logoName: "etabs" },
      { tile: { bg: "#2B6CB0", text: "SAP" }, name: "SAP2000", logoName: "sap2000" },
      { tile: { bg: "#C74634", text: "P6" }, name: "Primavera P6", logoName: "primavera" },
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
      { tile: { bg: "#217346", text: "X" }, name: "Microsoft Excel", logoName: "excel" },
      { tile: { bg: "#2B579A", text: "W" }, name: "Microsoft Word", logoName: "word" },
      { tile: { bg: "#D24726", text: "P" }, name: "Microsoft PowerPoint", logoName: "powerpoint" },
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
            title="Tools & Skills"
            kicker="The software and methods behind the drawings, schedules and estimates"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-3">
          {groups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-card p-6 shadow-card sm:p-7">
                <h3 className="mb-5 font-display text-lg font-semibold text-ink">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-3 rounded-lg bg-base px-4 py-3 text-[15px] text-ink transition-colors hover:bg-amber-soft"
                    >
                      <Logo item={item} />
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
            <span className="flex items-center gap-2.5 font-display text-lg font-semibold text-ink">
              <LuLanguages size={18} className="text-amber-deep" aria-hidden="true" />
              Languages
            </span>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-slate">
              {profile.languages.map((l) => (
                <li key={l.name}>
                  <span className="font-medium text-ink">{l.name}</span> · {l.level}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
