import Image from "next/image";
import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import { Event } from "@/data/events";

interface EventSpeakerProps {
  event: Event;
}

export default function EventSpeaker({ event }: EventSpeakerProps) {
  const { speaker } = event;

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center font-[var(--font-manrope)] text-4xl font-bold text-white">Featured Speaker</h2>

        <article className="surface-highest overflow-hidden rounded-3xl border border-white/5">
          <div className="md:flex">
            <div className="relative h-64 md:h-auto md:w-2/5">
              <Image src={speaker.image} alt={speaker.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#a3a6ff]/25 via-transparent to-[#c180ff]/25" />
            </div>

            <div className="flex-1 p-8 lg:p-10">
              <h3 className="font-[var(--font-manrope)] text-3xl font-bold text-white">{speaker.name}</h3>
              <p className="mt-5 leading-relaxed text-[#adaaaa]">{speaker.bio}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                {speaker.linkedin ? (
                  <Link href={speaker.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#1a1919] px-4 py-2 font-medium text-[#a3a6ff] transition-colors hover:bg-[#262626]">
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </Link>
                ) : null}
                <button className="inline-flex items-center gap-2 rounded-lg bg-[#262626] px-4 py-2 font-medium text-white transition-colors hover:bg-[#333]">
                  <Mail className="h-4 w-4" />
                  Contact
                </button>
              </div>
            </div>
          </div>

          <div className="h-1 bg-gradient-to-r from-[#a3a6ff] to-[#c180ff]" />
        </article>
      </div>
    </section>
  );
}
