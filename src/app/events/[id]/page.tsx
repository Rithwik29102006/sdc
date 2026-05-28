import { Metadata } from "next";
import { notFound } from "next/navigation";
import EventAgenda from "@/components/events/EventAgenda";
import EventCard from "@/components/events/EventCard";
import EventDetails from "@/components/events/EventDetails";
import EventHero from "@/components/events/EventHero";
import EventSpeaker from "@/components/events/EventSpeaker";
import { getEventById, getRelatedEvents } from "@/data/events";

interface EventPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    return { title: "Event Not Found" };
  }

  return {
    title: `${event.title} | SDC INDIA Events`,
    description: event.description,
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    notFound();
  }

  const relatedEvents = getRelatedEvents(event.id, 3);

  return (
    <div className="pb-20">
      <EventHero event={event} />

      <section className="section-shell py-16">
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="space-y-12 lg:w-2/3">
            <article>
              <h2 className="inline-block bg-gradient-to-r from-[#a3a6ff] to-[#c180ff] bg-clip-text font-[var(--font-manrope)] text-3xl font-bold text-transparent">
                About this Event
              </h2>
              <div className="mt-6 space-y-6 text-[#adaaaa]">
                <p className="text-lg leading-relaxed">{event.longDescription || event.description}</p>

                {event.whatYouWillLearn?.length ? (
                  <div>
                    <h3 className="mb-4 mt-8 text-xl font-semibold text-white">What you will learn:</h3>
                    <ul className="list-disc space-y-2 pl-6">
                      {event.whatYouWillLearn.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {event.whoShouldAttend?.length ? (
                  <div>
                    <h3 className="mb-4 mt-8 text-xl font-semibold text-white">Who should attend:</h3>
                    <ul className="list-disc space-y-2 pl-6">
                      {event.whoShouldAttend.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </article>
          </div>

          <div className="lg:w-1/3">
            <div className="sticky top-28">
              <EventDetails event={event} />
            </div>
          </div>
        </div>
      </section>

      {event.agenda?.length ? <EventAgenda event={event} /> : null}
      {event.speaker ? <EventSpeaker event={event} /> : null}

      <section className="section-shell py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#6063ee] to-[#a3a6ff] px-6 py-20 text-center sm:px-12">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <h2 className="relative mb-6 font-[var(--font-manrope)] text-3xl font-extrabold text-black sm:text-4xl">Register for this Event</h2>
          <p className="relative mx-auto mb-10 max-w-2xl text-lg text-black/85">
            Secure your spot now and join us for an unforgettable experience with industry experts and fellow developers.
          </p>

          <a
            href={event.registrationLink || "#register"}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-lg font-bold text-black transition-all duration-300 hover:scale-105"
          >
            Register Now
          </a>
        </div>
      </section>

      {relatedEvents.length > 0 ? (
        <section className="section-shell border-t border-white/5 py-16">
          <div className="mb-12 text-center">
            <h2 className="inline-block bg-gradient-to-r from-[#a3a6ff] to-[#c180ff] bg-clip-text font-[var(--font-manrope)] text-3xl font-bold text-transparent">
              Related Events
            </h2>
            <p className="mt-3 text-lg text-[#adaaaa]">Check out similar events you might be interested in.</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {relatedEvents.map((relatedEvent) => (
              <EventCard key={relatedEvent.id} event={relatedEvent} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
