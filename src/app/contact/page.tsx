export default function ContactPage() {
  return (
    <main className="section-shell py-24">
      <div className="surface-highest rounded-3xl p-10 md:p-14">
        <h1 className="font-[var(--font-manrope)] text-5xl font-extrabold text-white">Contact Us</h1>
        <p className="mt-4 max-w-2xl text-lg text-[#adaaaa]">Have questions, collaboration ideas, or speaker proposals? Reach out and we&apos;ll connect quickly.</p>

        <form className="mt-10 grid gap-4 md:grid-cols-2">
          <input className="rounded-xl border border-[#494847]/40 bg-[#000000] px-4 py-3 text-white outline-none placeholder:text-[#adaaaa]/60" placeholder="Your name" />
          <input className="rounded-xl border border-[#494847]/40 bg-[#000000] px-4 py-3 text-white outline-none placeholder:text-[#adaaaa]/60" placeholder="Your email" type="email" />
          <textarea className="min-h-40 rounded-xl border border-[#494847]/40 bg-[#000000] px-4 py-3 text-white outline-none placeholder:text-[#adaaaa]/60 md:col-span-2" placeholder="Message" />
          <button className="w-fit rounded-xl bg-[#a3a6ff] px-8 py-3 text-sm font-bold uppercase tracking-[0.14em] text-black">Send Message</button>
        </form>
      </div>
    </main>
  );
}
