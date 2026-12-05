import { LuMail, LuPhone, LuMapPin, LuBadgeCheck } from "react-icons/lu";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-charcoal bg-charcoal px-6 py-14 text-center text-white shadow-lift sm:px-10 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-forest/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-terracotta/25 blur-3xl"
            />
            <div className="relative">
              <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-[#F5B08B]">
                Section 05 // Contact
              </span>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Let&apos;s build something
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/75">
                Open to graduate study opportunities, site engineering roles, and
                research collaboration in construction management and sustainable
                materials.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-9 inline-flex items-center gap-2.5 rounded-xl bg-terracotta px-7 py-4 font-semibold text-white shadow-sm transition-colors hover:bg-terracotta-deep sm:px-9"
              >
                <LuMail size={18} aria-hidden="true" />
                <span className="break-all">{profile.email}</span>
              </a>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/75">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <LuPhone size={16} className="text-[#F5B08B]" aria-hidden="true" />
                  {profile.phone}
                </a>
                <span className="inline-flex items-center gap-2">
                  <LuMapPin size={16} className="text-[#F5B08B]" aria-hidden="true" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <LuBadgeCheck size={16} className="text-[#F5B08B]" aria-hidden="true" />
                  PEC Registered Engineer
                </span>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="pt-10 text-center font-mono text-xs uppercase tracking-wider text-slate">
          © {year} Usama Alam · Civil Engineer
        </p>
      </div>
    </section>
  );
}
