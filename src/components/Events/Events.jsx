import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { client, urlFor } from '../../sanity/client';
import EventGalleryModal from './EventGalleryModal';

const Events = () => {
  const [filter, setFilter] = useState('upcoming');
  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        // Fetch events including gallery images array
        const data = await client.fetch(`*[_type == "event"] | order(date asc) {
          _id,
          title,
          date,
          description,
          status,
          banner,
          image,
          gallery
        }`);
        setEventsData(data);
        
        // Automatically switch to 'past' tab if there are no upcoming events
        if (data.length > 0 && !data.some(event => event.status === 'upcoming')) {
          setFilter('past');
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);
  
  const filteredEvents = eventsData.filter(event => event.status === filter);

  return (
    <section id="events" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 reveal">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Discover Opportunities</h2>
            <p className="text-secondary">Workshops, hackathons, and founder talks.</p>
          </div>
          
          {/* Filter Tabs */}
          <div className="flex bg-warm-gray p-1 rounded-full mt-6 md:mt-0 w-max">
            <button 
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'upcoming' ? 'bg-white shadow-sm text-primary' : 'text-secondary hover:text-primary'}`}
              onClick={() => setFilter('upcoming')}
            >
              Upcoming
            </button>
            <button 
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'past' ? 'bg-white shadow-sm text-primary' : 'text-secondary hover:text-primary'}`}
              onClick={() => setFilter('past')}
            >
              Past Events
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-orange border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredEvents.length === 0 ? (
          <p className="text-center text-secondary py-12">No {filter} events found.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8 reveal delay-100" id="events-grid">
            {filteredEvents.map((event, index) => {
              const eventImage = event.banner || event.image;
              return (
              <div
                key={event._id}
                className="group glass-card rounded-3xl overflow-hidden cursor-pointer flex flex-col"
                onClick={() => setSelectedEvent(event)}
                role="button"
                tabIndex={0}
                aria-label={`View gallery for ${event.title}`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedEvent(event); }}
              >
                <div className="h-48 bg-gray-200 relative overflow-hidden shrink-0">
                  {eventImage ? (
                    <img 
                      src={urlFor(eventImage).width(800).height(400).url()} 
                      alt={event.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-orange/20 to-yellow/20 flex items-center justify-center">
                      <span className="text-orange font-bold text-xl">IEDC</span>
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange">
                    {event.date || 'TBA'}
                  </div>
                  {/* Gallery indicator badge */}
                  {event.gallery && event.gallery.length > 0 && (
                    <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white flex items-center gap-1.5">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M3 15l5-5 4 4 4-4 5 5" />
                      </svg>
                      {event.gallery.length}+ photos
                    </div>
                  )}
                </div>
                <div className="p-6 relative flex flex-col flex-grow">
                  <div className="absolute top-0 left-0 w-full h-1 bg-[image:var(--background-image-gradient-signature)] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-orange transition-colors">{event.title}</h3>
                  <p className="text-sm text-secondary mb-4 flex-grow">{event.description}</p>
                  <span className="text-sm font-semibold text-primary flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                    {filter === 'upcoming' ? 'Learn More' : 'View Gallery'} <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </span>
                </div>
              </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Gallery Modal */}
      {selectedEvent && (
        <EventGalleryModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </section>
  );
};

export default Events;
