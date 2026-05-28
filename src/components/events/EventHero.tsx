import Image from "next/image";
import { Calendar, MapPin, Clock } from "lucide-react";
import { Event } from "@/types/events";

interface EventHeroProps {
  event: Event;
}

export default function EventHero({ event }: EventHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      {/* Background Glows/Image */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {event.image ? (
          <>
            <div className="absolute inset-0 bg-cover bg-center opacity-15 blur-xl scale-110" style={{ backgroundImage: `url(${event.image})` }} />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0e0e0e]/10 via-[#0e0e0e]/90 to-[#0e0e0e]" />
          </>
        ) : (
          <div className="absolute left-1/2 top-12 h-[400px] w-full -translate-x-1/2 bg-[radial-gradient(circle_at_center,rgba(96,99,238,0.15)_0%,transparent_70%)]" />
        )}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-8">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-primary-dim/15 border border-primary-dim/30 px-3 py-1 text-xs font-semibold text-primary-dim uppercase tracking-wider">
            {event.category}
          </span>
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
            event.isPast 
              ? "bg-white/5 text-white/50 border-white/10" 
              : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
          }`}>
            {event.isPast ? "Past Event" : "Upcoming"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <h1 className="hero-gradient type-heading text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl leading-none">
              {event.title}
            </h1>
            <p className="max-w-2xl text-lg text-on-surface-variant leading-relaxed">
              {event.description}
            </p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-[#adaaaa] pt-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#a3a6ff]" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#a3a6ff]" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#a3a6ff]" />
                <span>{event.duration}</span>
              </div>
            </div>
          </div>

          {event.image && (
            <div className="lg:col-span-4 relative h-64 sm:h-80 lg:h-64 rounded-3xl overflow-hidden glass-card border border-white/10 shadow-2xl">
              <Image 
                src={event.image} 
                alt={event.title} 
                fill 
                priority
                className="object-cover transition-transform duration-500 hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
