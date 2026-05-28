/* eslint-disable @next/next/no-img-element */
import { headers } from "next/headers";
import InteractiveBackground from "@/components/ui/InteractiveBackground";

function getClientIpFromHeaders(headerStore: Headers): string {
  const forwardedFor = headerStore.get("x-forwarded-for");
  if (forwardedFor) {
    // x-forwarded-for may include a list: client, proxy1, proxy2
    return forwardedFor.split(",")[0]?.trim() || "IP unavailable";
  }

  return (
    headerStore.get("x-real-ip") ||
    headerStore.get("cf-connecting-ip") ||
    headerStore.get("x-client-ip") ||
    "IP unavailable"
  );
}

export default async function Home() {
  const headerStore = await headers();
  const clientIp = getClientIpFromHeaders(headerStore);

  return (
    <main className="relative overflow-x-clip font-body">
      <InteractiveBackground />
      <div className="ambient-glow -left-28 -top-28 h-[260px] w-[260px] bg-primary sm:-left-40 sm:-top-40 sm:h-[380px] sm:w-[380px] md:-left-48 md:-top-48 md:h-[500px] md:w-[500px]" />
      <div className="ambient-glow -right-24 top-[12%] h-[280px] w-[280px] bg-secondary sm:-right-32 sm:top-[18%] sm:h-[420px] sm:w-[420px] md:-right-48 md:top-[20%] md:h-[600px] md:w-[600px]" />

      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-20 pt-24 sm:px-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="z-10 mx-auto w-full max-w-6xl pb-20 text-center md:pb-24 lg:pb-28">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-secondary/45 bg-secondary-container/45 px-3 py-1">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            <span className="type-kicker text-on-secondary-container">Welcome {clientIp}</span>
          </div>

          <h1 className="type-display mb-6 text-[16vw] italic text-white sm:text-[12vw] md:text-8xl lg:text-9xl">
            SDC <span className="gradient-text">INDIA</span>
          </h1>

          <div className="mx-auto max-w-3xl">
            <h2 className="type-heading mb-8 text-3xl text-on-surface-variant md:text-5xl">
              Building the Future with Student Developers.
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-on-surface-variant opacity-80 md:text-xl">
              Innovate, Collaborate, and Elevate your engineering skills. Join a network of elite student engineers pushing the boundaries of technology.
            </p>
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-6">
            <button className="hero-gradient-fill w-full rounded-xl px-8 py-4 text-lg font-bold tracking-tight text-on-primary-fixed transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(163,166,255,0.3)] sm:w-auto sm:px-10 sm:py-5">
              Get Started
            </button>
            <button className="w-full rounded-xl border border-outline-variant/30 px-8 py-4 text-lg font-bold tracking-tight text-white transition-all duration-300 hover:bg-white/5 sm:w-auto sm:px-10 sm:py-5">
              Learn More
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 flex flex-col items-center gap-2 opacity-40 md:bottom-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Explore</span>
          <div className="h-12 w-[1px] bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:px-8 md:py-24">
        <div className="grid h-auto grid-cols-1 gap-6 md:h-[600px] md:grid-cols-12">
          <div className="group relative flex flex-col justify-end overflow-hidden rounded-xl bg-surface-container-low p-6 sm:p-8 md:col-span-7 md:p-10">
            <div className="absolute right-0 top-0 h-full w-full opacity-20 transition-transform duration-700 group-hover:scale-105">
              <img
                alt="Cyberpunk high tech servers"
                className="h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzfLHVpVaK8yMe53kUMwLtlrGxX9VaSr_xfWrpJMtwH40CpfUL2baehpXoIFR1ykUL4MsX7iMly-lJOX3TEBZkWFxOi4RipkHEvMPpSUZcJITM2_qv8Za8tPuzkr2HmLEq52VDVXsIAqovF9-PDjxKhLM1vbxRRoeNH0QE8vL6r--JCZaqscuOfZMDP93o46JWrpQy0psncS58Yr3azQE53iDjntn6ODtEkyAPb4MM2KE8eLfHzDP3p6N1_b7zCALPik8x_psTN3Pk"
              />
            </div>
            <div className="relative z-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-tertiary/20 bg-tertiary/10 transition-colors group-hover:border-tertiary/50">
                <span className="material-symbols-outlined text-3xl text-tertiary">terminal</span>
              </div>
              <h3 className="type-heading mb-4 text-4xl font-extrabold text-white">Master Modern Stacks</h3>
              <p className="max-w-md text-lg text-on-surface-variant">From Rust to Next.js, we dive deep into the technologies shaping the next generation of software.</p>
            </div>
          </div>

          <div className="group flex flex-col items-start rounded-xl bg-surface-container-highest p-6 sm:p-8 md:col-span-5 md:p-10">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 transition-colors group-hover:border-primary/50">
              <span className="material-symbols-outlined text-3xl text-primary">groups</span>
            </div>
            <h3 className="type-heading mb-4 text-3xl text-white">Elite Community</h3>
            <p className="mb-8 text-lg text-on-surface-variant">Access a network of thousands of developers from India&apos;s top engineering colleges.</p>
            <div className="mt-auto flex -space-x-3">
              <img className="h-10 w-10 rounded-full border-2 border-surface" alt="profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHDI6_nfQcvM0xY-pP8_gAkmObZokxv63M6yXIahjn2BWxDcqmQ61ToQOLxh0s9s_DmjzYH4LLmDi62y7UV6eToSJeSjXfQ1BjsZAtiW-DmMwHTGHzqFihXSfGNSzuDRDjZUDJfBuOwLzanU5-Qg0wuoNdv_L5OB2koEZg_k4O9yyoU_KRe6UDqcHAYhXOrzgZD1Mx301DCg4k5yivOJbXSKx5gP1O88GXLXFpfk3BSU4iCr9_OHgGwuWb_jx2MSkb2chN1BnJoM7Y" />
              <img className="h-10 w-10 rounded-full border-2 border-surface" alt="profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuhffxwU8TqzY0Ov6BBvqYZVrE07KmxyDskkVjZfg7TkBhu44xNxc-PSCjYTntsXtKSRaQRS8OMZYYCldhFWRbxJyli8v_rskAyRmKztqEF69tWfzjnDG-23NdhsJyeOtGaHZ-KRGpuVL_Atf7iSrcYiLN68c3qSMpSnrCGnjQP8oxiN-gY47hwxD-FxOdJ6K-86lZUyc35NV21PPcOAiDoPBDwRGmmwmVENCYXKgWtU_ci0V9TSju3Aw2rRk8kaZ0NoGTMPC-Pwo-" />
              <img className="h-10 w-10 rounded-full border-2 border-surface" alt="profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXA8hryEqMYpyg28Ho57i1RMklXUJ7pH58sX_0x1Wb8Qm687WFbyFii3PWGbC13uc0mJiP1pMBee2r5EVPiN08DNhRfdDv2Ekk7IxfuMqmKDOCO6eVdW1Fi14dfcy9RxLt_y99t3Ic2vWwfAEby0JVwvp2UKL12ecMPj5p8rse4GTyan95NaNxYyd7T0MEt5uMo-l7tE-Krg4fd2D3LHFYne9gBbeTu7OgbxrBGFlTSwkNsxMA3XHVVgNXyfrlDDOoo7LCGkuu3fsq" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-surface bg-surface-container text-[10px] font-bold">+2k</div>
            </div>
          </div>

          <div className="group rounded-xl border border-white/[0.03] bg-surface-container p-6 sm:p-8 transition-colors hover:border-white/10 md:col-span-4">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#a3a6ff]/20 bg-[#a3a6ff]/10 transition-colors group-hover:border-[#a3a6ff]/50">
              <span className="material-symbols-outlined text-3xl text-[#a3a6ff]">event_available</span>
            </div>
            <h4 className="mb-2 text-xl font-bold text-white">Hackathons</h4>
            <p className="text-sm text-on-surface-variant">Intense 48-hour build sessions with rewards from top tech partners.</p>
          </div>

          <div className="group rounded-xl border border-white/[0.03] bg-surface-container p-6 sm:p-8 transition-colors hover:border-white/10 md:col-span-4">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-tertiary/20 bg-tertiary/10 transition-colors group-hover:border-tertiary/50">
              <span className="material-symbols-outlined text-3xl text-tertiary">school</span>
            </div>
            <h4 className="mb-2 text-xl font-bold text-white">Mentorship</h4>
            <p className="text-sm text-on-surface-variant">Direct access to industry experts from FAANG and high-growth startups.</p>
          </div>

          <a href="/events" className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl bg-primary p-6 sm:p-8 md:col-span-4">
            <div className="absolute -mr-16 -mt-16 h-32 w-32 bg-white/10 blur-3xl transition-all group-hover:bg-white/20" />
            <h4 className="relative z-10 mb-2 text-xl font-bold text-on-primary-fixed">Events</h4>
            <div className="relative z-10 flex items-center gap-2 text-sm font-bold text-on-primary-fixed">
              View Events <span className="material-symbols-outlined">arrow_forward</span>
            </div>
          </a>
        </div>
      </section>

      <section className="bg-surface-container-low/30 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4 md:gap-12">
            <div><div className="font-headline mb-2 text-5xl font-black text-white">50k+</div><div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Members</div></div>
            <div><div className="font-headline mb-2 text-5xl font-black text-white">120+</div><div className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Events</div></div>
            <div><div className="font-headline mb-2 text-5xl font-black text-white">45</div><div className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">Chapters</div></div>
            <div><div className="font-headline mb-2 text-5xl font-black text-white">1M+</div><div className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dim">Line of code</div></div>
          </div>
        </div>
      </section>
    </main>
  );
}
