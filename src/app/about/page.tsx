import Image from "next/image";
import GlassCards from "@/components/ui/glass-cards";
import AmbientBackground from "@/components/ui/AmbientBackground";
import {
  aboutPageContent,
  impactStatsStub,
  partnerLogosStub,
} from "@/data/about";

export default function AboutPage() {
  const half = Math.ceil(partnerLogosStub.length / 2);
  const partnerRowOne = partnerLogosStub.slice(0, half);
  const partnerRowTwo = partnerLogosStub.slice(half);
  // 4 copies ensures track is wider than any viewport for seamless looping
  const rowOneFill = Array.from({ length: 4 }, () => partnerRowOne).flat();
  const rowTwoFill = Array.from({ length: 4 }, () => partnerRowTwo).flat();

  return (
    <main className="relative pb-10 pt-32 font-body text-on-surface">
      <AmbientBackground />
      <section className="mx-auto mb-28 max-w-7xl px-8">
        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
          <div className="space-y-8">
            <span className="type-kicker text-primary">{aboutPageContent.heroTag}</span>
            <h1 className="type-heading text-6xl font-extrabold md:text-7xl">
              {aboutPageContent.heroTitle.split(" ").slice(0, -1).join(" ")} <span className="gradient-text">{aboutPageContent.heroTitle.split(" ").slice(-1)}</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant">{aboutPageContent.heroSubtitle}</p>
            <div className="flex gap-4">
              <div className="mt-3 h-[1px] w-12 bg-primary" />
              <p className="text-sm italic text-on-surface-variant">Engineering excellence through radical collaboration.</p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute -inset-4 rounded-full bg-primary/10 blur-3xl transition-all duration-700 group-hover:bg-primary/20" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-container-high shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(163,166,255,0.35),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(193,128,255,0.28),transparent_42%)]" />
              <div className="absolute bottom-8 left-8 right-8 text-sm text-on-surface-variant">
                Building India&apos;s strongest student developer ecosystem.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mb-32 grid max-w-7xl grid-cols-1 gap-8 px-8 md:grid-cols-2">
        <article className="glass-card space-y-6 rounded-3xl p-12 transition-colors hover:border-primary/20">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
          </div>
          <h3 className="font-headline text-3xl font-bold">Our Mission</h3>
          <p className="leading-relaxed text-on-surface-variant">{aboutPageContent.mission}</p>
        </article>

        <article className="glass-card space-y-6 rounded-3xl p-12 transition-colors hover:border-[#8ce7ff]/20">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8ce7ff]/10 text-[#8ce7ff]">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span>
          </div>
          <h3 className="font-headline text-3xl font-bold">Our Vision</h3>
          <p className="leading-relaxed text-on-surface-variant">{aboutPageContent.vision}</p>
        </article>
      </section>

      <section className="mb-32 py-28">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="type-heading mb-6 text-4xl">The Founding Story</h2>
            <div className="mx-auto mb-8 h-1 w-20 bg-gradient-to-r from-primary to-secondary" />
            <p className="text-lg leading-relaxed text-on-surface-variant">{aboutPageContent.foundingStory}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto mb-32 max-w-7xl px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {impactStatsStub.map((stat, idx) => {
            const accent = idx === 0 ? "#8ce7ff" : idx === 1 ? "#a3a6ff" : "#e9cdff";
            const glowColor = idx === 0 ? "rgba(140,231,255,0.14)" : idx === 1 ? "rgba(96,99,238,0.2)" : "rgba(233,205,255,0.14)";
            return (
              <div key={stat.label} className="glass-card relative overflow-hidden rounded-3xl p-12 text-center">
                <div
                  className="pointer-events-none absolute inset-0 rounded-3xl"
                  style={{ background: `radial-gradient(circle at 50% 20%, ${glowColor}, transparent 65%)` }}
                />
                <div className="relative z-10 space-y-4">
                  <div
                    className="font-headline text-7xl font-black tracking-tighter"
                    style={{ color: accent }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="mx-auto h-px w-16"
                    style={{ background: `linear-gradient(to right, transparent, ${accent}66, transparent)` }}
                  />
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-on-surface-variant">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>


      <section className="mx-auto mb-32 max-w-7xl px-8">
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-on-surface-variant">Supported by Industry Titans</p>
          <div className="mx-auto h-[1px] w-24 bg-white/10" />
        </div>

        <div className="space-y-3">
          <div className="partner-marquee">
            <div className="partner-marquee-track">
              {rowOneFill.map((logo, index) => (
                <div key={`r1-${index}`} className="partner-pill">
                  <Image src={logo.src} alt={logo.alt} width={120} height={40} unoptimized style={{ height: "36px", width: "auto", maxWidth: "120px" }} className="grayscale opacity-60 object-contain" />
                </div>
              ))}
            </div>
          </div>

          <div className="partner-marquee">
            <div className="partner-marquee-track partner-marquee-track--reverse">
              {rowTwoFill.map((logo, index) => (
                <div key={`r2-${index}`} className="partner-pill">
                  <Image src={logo.src} alt={logo.alt} width={120} height={40} unoptimized style={{ height: "36px", width: "auto", maxWidth: "120px" }} className="grayscale opacity-60 object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section >
        <GlassCards />
      </section>
    </main>
  );
}
