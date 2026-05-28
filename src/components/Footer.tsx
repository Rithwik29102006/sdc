import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 w-full border-t border-white/5 bg-[#0e0e0e] pt-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-8 pb-12 md:grid-cols-4">
        <div className="col-span-1 md:col-span-1">
          <span className="mb-4 block text-xl font-bold text-white">SDC India</span>
          <p className="mb-6 max-w-xs text-sm leading-relaxed text-white/50">
            The premier hub for student engineers, building the future of the Indian tech ecosystem one project at a time.
          </p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined cursor-pointer text-white/50 transition-colors hover:text-[#a3a6ff]">hub</span>
            <span className="material-symbols-outlined cursor-pointer text-white/50 transition-colors hover:text-[#a3a6ff]">code</span>
            <span className="material-symbols-outlined cursor-pointer text-white/50 transition-colors hover:text-[#a3a6ff]">public</span>
          </div>
        </div>

        <div>
          <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">Navigation</h4>
          <ul className="space-y-4">
            <li><Link className="block text-sm text-white/50 transition-transform duration-200 hover:translate-x-1 hover:text-white" href="/about">About</Link></li>
            <li><Link className="block text-sm text-white/50 transition-transform duration-200 hover:translate-x-1 hover:text-white" href="/events">Events</Link></li>
            <li><Link className="block text-sm text-white/50 transition-transform duration-200 hover:translate-x-1 hover:text-white" href="/blog">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">Legal</h4>
          <ul className="space-y-4">
            <li><a className="block text-sm text-white/50 transition-transform duration-200 hover:translate-x-1 hover:text-white" href="#">Privacy</a></li>
            <li><a className="block text-sm text-white/50 transition-transform duration-200 hover:translate-x-1 hover:text-white" href="#">Terms</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">Join Newsletter</h4>
          <p className="mb-4 text-xs text-white/50">Stay updated with the latest events and tech news.</p>
          <div className="flex overflow-hidden rounded-lg">
            <input className="w-full border-none bg-[#262626] px-3 py-2 text-sm text-white outline-none" placeholder="Email" type="email" />
            <button className="bg-[#a3a6ff] px-4 py-2">
              <span className="material-symbols-outlined text-sm text-black">send</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 px-8 py-8 md:flex-row">
        <span className="text-center text-sm text-white/50 md:text-left">© 2024 SDC India. Engineering the future.</span>
        <div className="flex gap-8">
          <span className="cursor-pointer text-xs text-white/30 transition-colors hover:text-white">INSTAGRAM</span>
          <span className="cursor-pointer text-xs text-white/30 transition-colors hover:text-white">TWITTER</span>
          <span className="cursor-pointer text-xs text-white/30 transition-colors hover:text-white">LINKEDIN</span>
        </div>
      </div>
    </footer>
  );
}
