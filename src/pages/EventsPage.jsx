import { useMemo, useState } from 'react';
import EventCard from '../components/events/EventCard';
import { useEventLightbox } from '../components/events/EventLightbox';
import PageHero from '../components/ui/PageHero';
import { EVENT_FILTERS, EVENTS } from '../data/events';
import { usePageTitle } from '../hooks/usePageTitle';

export default function EventsPage() {
  usePageTitle('Events & Activities');
  const [filter, setFilter] = useState('All');
  const openEvent = useEventLightbox();

  // keep each event's index in the full list so the lightbox can step through all of them
  const visible = useMemo(
    () =>
      EVENTS.map((event, index) => ({ event, index })).filter(({ event }) => filter === 'All' || event.year === filter),
    [filter],
  );

  return (
    <>
      <PageHero image="activities/freshers_party/1.jpeg" title="Events & Activities" />
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter events by year">
            {EVENT_FILTERS.map((year) => (
              <button
                key={year}
                type="button"
                aria-pressed={year === filter}
                onClick={() => setFilter(year)}
                className={`px-5 py-2 rounded-full text-sm font-semibold border ${
                  year === filter
                    ? 'bg-forest-600 text-white border-forest-600'
                    : 'bg-white text-forest border-forest/20 hover:border-forest-600'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map(({ event, index }) => (
              <EventCard key={`${event.image}-${index}`} event={event} onOpen={() => openEvent(index)} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
