"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Info, CalendarDays, Users, Newspaper } from "lucide-react";
import { NavBar } from "@/components/ui/tubelight-navbar";

const navItems = [
  { name: "Home", url: "/", icon: Home },
  { name: "About", url: "/about", icon: Info },
  { name: "Events", url: "/events", icon: CalendarDays },
  { name: "Community", url: "/community", icon: Users },
  { name: "Blog", url: "/blog", icon: Newspaper },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <Link
        href="/"
        className="fixed left-4 top-4 z-[60] rounded-2xl border border-white/10 bg-black/35 p-2 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all hover:border-primary/40 hover:bg-black/45 sm:left-6 sm:top-6"
        aria-label="SDC India Home"
      >
        <Image
          src="/sdc-india-logo.jpeg"
          alt="SDC India logo"
          width={108}
          height={40}
          className="h-9 w-auto rounded-md object-contain sm:h-10"
          priority
        />
      </Link>

      <NavBar items={navItems} activeUrl={pathname} className="w-max" />
    </>
  );
}
