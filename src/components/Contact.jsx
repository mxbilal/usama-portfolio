import { LuMail, LuPhone, LuMapPin, LuBadgeCheck } from "react-icons/lu";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-charcoal px-6 py-14 text-center shadow-lift sm:px-10 sm:py-20">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 55% 60% at 50% 0%, rgba(199,123,30,0.22), transparent 70%)",
              }}
              aria-hidden="true"
            />
            <div className="relative">
              <h2 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Let's build something.
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/70">
                Open to graduate study opportunities, site engineering roles, and
                research collaboration in construction management and sustainable
                materials.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-amber px-7 py-4 font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-glow sm:px-9"
              >
                <LuMail size={19} aria-hidden="true" />
                <span className="break-all">{profile.email}</span>
              </a>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/70">
                <span className="inline-flex items-center gap-2">
                  <LuPhone size={15} className="text-amber" aria-hidden="true" />
                  {profile.phone}
                </span>
                <span className="inline-flex items-center gap-2">
                  <LuMapPin size={15} className="text-amber" aria-hidden="true" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <LuBadgeCheck size={15} className="text-amber" aria-hidden="true" />
                  PEC CIVIL/081975
                </span>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="pt-10 text-center text-sm text-slate">
          © {year} Usama Alam · Civil Engineer
        </p>
      </div>
    </section>
  );
}
