import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Download, Play } from "lucide-react";
import type { ToolPromo } from "@/lib/toolPromo";

type Promo = ToolPromo & { download: string };

const PRIMARY =
  "inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C56E3D] hover:bg-[#A64D32] text-white text-xs uppercase tracking-[0.2em] font-black transition-colors";
const GHOST =
  "inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 hover:border-[#C56E3D] text-white text-xs uppercase tracking-[0.2em] font-black transition-colors";

export function HeroActions({ promo }: { promo: Promo }) {
  return (
    <>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={promo.download} className={`${PRIMARY} px-8 py-5 shadow-[0_18px_50px_-12px_rgba(197,110,61,0.7)]`}>
          <Download size={16} aria-hidden /> {promo.cta}
        </a>
        <a href="#demo" className={`${GHOST} px-8 py-5`}>
          <Play size={14} aria-hidden /> {promo.demoLabel}
        </a>
      </div>
      <p className="mt-4 text-sm font-bold text-[#C56E3D]">{promo.tagline}</p>
    </>
  );
}

const TILT = [
  "left-0 top-10 -rotate-[9deg] group-hover:-rotate-[13deg] group-hover:-translate-x-3",
  "left-[27%] top-0 z-10 rotate-[1deg] group-hover:-translate-y-3",
  "right-0 top-12 rotate-[9deg] group-hover:rotate-[13deg] group-hover:translate-x-3",
];

export function HeroShots({ promo }: { promo: Promo }) {
  const height = promo.shotRatio === "aspect-[9/16]" ? "h-[27rem]" : "h-[22rem]";
  return (
    <div className={`group relative hidden lg:block ${height}`}>
      <div aria-hidden className="absolute inset-6 rounded-full bg-[#C56E3D]/25 blur-3xl" />
      {promo.shots.map((shot, i) => (
        <div
          key={shot.src}
          className={`absolute w-[46%] ${promo.shotRatio} overflow-hidden rounded-[1.4rem] border border-white/15 bg-[#0F0F0F] shadow-2xl shadow-black transition-transform duration-500 ${TILT[i]}`}
        >
          <Image src={shot.src} alt={shot.alt} fill sizes="260px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export function SideRail({ promo, links }: { promo: Promo; links: { label: string; id: string }[] }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28 flex flex-col gap-4">
        <div className="rounded-[1.75rem] border border-[#C56E3D]/40 bg-gradient-to-b from-[#C56E3D]/25 to-[#0F0F0F] p-6">
          <p className="font-[family-name:var(--font-fraunces)] text-2xl font-black tracking-tight text-white leading-tight">
            {promo.tagline}
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {promo.facts.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm text-white/70 leading-snug">
                <Check size={15} className="mt-0.5 shrink-0 text-[#C56E3D]" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <a href={promo.download} className={`${PRIMARY} mt-5 w-full px-5 py-4`}>
            <Download size={16} aria-hidden /> {promo.cta}
          </a>
          <a href="#demo" className={`${GHOST} mt-2.5 w-full px-5 py-3.5`}>
            <Play size={13} aria-hidden /> {promo.demoLabel}
          </a>
        </div>

        {links.length > 0 && (
          <nav aria-label="On this page" className="flex flex-wrap gap-2">
            {[...links, { label: "FAQ", id: "faq" }].map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="rounded-full border border-white/10 bg-[#0F0F0F] px-3.5 py-1.5 text-xs font-bold text-white/60 hover:border-[#C56E3D] hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}

        <Link
          href="/contact"
          className="group flex items-center justify-between gap-4 rounded-[1.75rem] border border-white/10 bg-[#0F0F0F] p-5 hover:border-[#C56E3D]/60 transition-colors"
        >
          <span>
            <span className="block font-bold text-white leading-snug">{promo.hireTitle}</span>
            <span className="mt-1 block text-sm text-[#C56E3D] font-bold">Start a project</span>
          </span>
          <ArrowUpRight
            size={22}
            className="shrink-0 text-[#C56E3D] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden
          />
        </Link>
      </div>
    </aside>
  );
}

export function ClosingBanner({ promo }: { promo: Promo }) {
  if (!promo.closing) return null;
  return (
    <div className="mt-14 rounded-[2rem] bg-gradient-to-br from-[#C56E3D] to-[#A23E52] p-8 md:p-12 text-center">
      <h2 className="font-[family-name:var(--font-fraunces)] text-3xl md:text-4xl font-black tracking-tighter text-white">
        {promo.closing.title}
      </h2>
      <p className="mt-3 text-white/85">{promo.closing.text}</p>
      <a
        href={promo.download}
        className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-black text-[#141B1A] hover:bg-[#F7F3E9] transition-colors"
      >
        <Download size={16} aria-hidden /> {promo.cta}
      </a>
    </div>
  );
}

export function MobileBar({ promo }: { promo: Promo }) {
  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-white/10 bg-[#050505]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur">
      <a href={promo.download} className={`${PRIMARY} flex-1 px-4 py-4`}>
        <Download size={16} aria-hidden /> {promo.cta}
      </a>
      <Link href="/contact" className={`${GHOST} px-5 py-4`}>
        Hire me
      </Link>
    </div>
  );
}
