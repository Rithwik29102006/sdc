import Link from "next/link";
import Image from "next/image";
import AmbientBackground from "@/components/ui/AmbientBackground";
import EventsSection from "@/components/events/EventsSection";
import EventCard from "@/components/events/EventCard";
import { EVENTS } from "@/data/events";

export default function EventsPage() {
  const upcomingEvents = EVENTS.filter(e => !e.isPast);
  const pastEvents = EVENTS.filter(e => e.isPast);

  return (
    <main className="relative pt-24 font-body text-on-surface min-h-screen">
      <AmbientBackground />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-8 py-24 md:py-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute left-1/2 top-0 h-full w-full -translate-x-1/2 bg-[radial-gradient(circle_at_center,rgba(163,166,255,0.12)_0%,transparent_70%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <h1 className="hero-gradient type-heading mb-8 text-5xl font-extrabold tracking-tighter md:text-8xl">SDC INDIA Events</h1>
          <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-on-surface-variant md:text-xl">
            Empowering the next generation of engineers through world-class hackathons, technical summits, and collaborative meetups.
          </p>
          <div className="flex flex-col items-center justify-center gap-6 md:flex-row">
            <a href="#upcoming" className="w-full rounded-xl bg-primary px-10 py-4 text-lg font-bold text-on-primary-fixed shadow-[0_0_20px_rgba(163,166,255,0.3)] transition-all hover:-translate-y-[2px] md:w-auto">Upcoming Events</a>
            <a href="#highlights" className="glass-card w-full rounded-xl px-10 py-4 text-lg font-bold text-primary transition-all hover:bg-white/5 md:w-auto">Past Highlights</a>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section id="upcoming" className="relative z-10 mx-auto max-w-7xl px-8 py-20">
        <div className="mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="type-kicker text-primary font-bold">Limited Availability</span>
            <h2 className="type-heading mt-2 text-4xl font-extrabold">Upcoming Experiences</h2>
          </div>
          <div className="flex gap-4">
            <span className="rounded-full bg-primary/10 border border-primary/20 px-4 py-1 text-xs font-semibold text-primary">{upcomingEvents.length} UPCOMING</span>
          </div>
        </div>

        <EventsSection events={upcomingEvents} />
      </section>

      {/* Past Event Highlights Section */}
      <section id="highlights" className="relative z-20 py-24 bg-surface-container-low/30 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mb-16 border-t border-outline-variant/10 pt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="type-heading text-4xl font-extrabold">Event Highlights</h2>
              <p className="mt-2 text-on-surface-variant">Exploring the impact of our flagship technical experiences.</p>
            </div>
            <div className="rounded-full bg-secondary-container/30 px-4 py-1 text-xs font-semibold text-secondary-fixed border border-secondary/20 uppercase tracking-[0.14em]">
              {pastEvents.length} PREVIOUS SESSIONS
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 relative z-30">
            {pastEvents.map((event) => (
              <div key={event.id} className="relative group isolate">
                <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none -z-10" />
                <EventCard event={event} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-24">
        <div className="glass-card relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] p-8 md:p-20 border border-outline-variant/10">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />
          <div className="absolute -left-10 -bottom-10 h-64 w-64 rounded-full bg-secondary/10 blur-[100px]" />
          <div className="relative z-10 text-center">
            <h2 className="type-heading mb-6 text-4xl font-extrabold md:text-5xl">Never miss an update.</h2>
            <p className="mx-auto mb-12 max-w-xl text-lg text-on-surface-variant">Get notified about upcoming hackathons, speaker announcements, and exclusive community invites.</p>
            <form className="mx-auto flex max-w-2xl flex-col gap-4 md:flex-row">
              <div className="flex-grow">
                <input
                  className="w-full rounded-xl border border-outline-variant/20 bg-surface-container-lowest px-6 py-4 text-white outline-none placeholder:text-on-surface-variant/40 focus:border-primary/50 transition-colors"
                  placeholder="yourname@engineering.com"
                  type="email"
                />
              </div>
              <button
                className="rounded-xl bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-on-primary-fixed transition-all hover:shadow-[0_0_20px_rgba(163,166,255,0.4)] hover:-translate-y-0.5"
                type="submit"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
