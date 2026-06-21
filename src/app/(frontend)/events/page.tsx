import { Calendar, Clock, MapPin } from 'lucide-react'
import { getPayloadClient } from '@/lib/payload'
import { format } from 'date-fns'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Events — Catholic Church of the Beatitudes',
  description: 'Upcoming events at the Catholic Church of the Beatitudes, Zwavelpoort, Pretoria.',
}

export const revalidate = 60

type EventDoc = { id: string; title: string; startDate: string; endDate?: string | null; location?: string | null }
type PaginatedEvents = { docs: EventDoc[] }

export default async function EventsPage() {
  let upcoming: PaginatedEvents = { docs: [] }
  let past: PaginatedEvents = { docs: [] }
  try {
    const payload = await getPayloadClient()
    const results = await Promise.all([
      payload.find({
        collection: 'events',
        where: {
          status: { equals: 'published' },
          startDate: { greater_than_equal: new Date().toISOString() },
        },
        sort: 'startDate',
        limit: 20,
      }),
      payload.find({
        collection: 'events',
        where: {
          status: { equals: 'published' },
          startDate: { less_than: new Date().toISOString() },
        },
        sort: '-startDate',
        limit: 10,
      }),
    ])
    upcoming = results[0] as unknown as PaginatedEvents
    past = results[1] as unknown as PaginatedEvents
  } catch {
    // Database not connected yet
  }

  return (
    <div>
      <section className="bg-primary-dark text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Events</h1>
          <div className="w-16 h-1 bg-accent mx-auto" />
          <p className="text-white/70 mt-4 max-w-lg mx-auto">
            Join us for upcoming parish events and community gatherings.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
            <Calendar className="h-6 w-6 text-accent" />
            Upcoming Events
          </h2>

          {upcoming.docs.length > 0 ? (
            <div className="space-y-6">
              {upcoming.docs.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="flex">
                    <div className="bg-accent text-primary-dark p-4 flex flex-col items-center justify-center min-w-20">
                      <span className="text-2xl font-bold">
                        {format(new Date(event.startDate), 'dd')}
                      </span>
                      <span className="text-sm font-medium uppercase">
                        {format(new Date(event.startDate), 'MMM')}
                      </span>
                    </div>
                    <div className="p-5 flex-1">
                      <h3 className="text-lg font-semibold text-text-main">{event.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-text-light">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {format(new Date(event.startDate), 'HH:mm')}
                          {event.endDate && ` – ${format(new Date(event.endDate), 'HH:mm')}`}
                        </span>
                        {event.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-warm rounded-xl">
              <Calendar className="h-12 w-12 text-text-light mx-auto mb-4" />
              <p className="text-text-light text-lg">No upcoming events at the moment.</p>
              <p className="text-text-light text-sm mt-2">Check back soon for new events!</p>
            </div>
          )}

          {past.docs.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-primary-dark mb-6">Past Events</h2>
              <div className="space-y-4">
                {past.docs.map((event) => (
                  <div
                    key={event.id}
                    className="bg-gray-50 rounded-lg p-5 border border-border opacity-75"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-text-main">{event.title}</h3>
                      <span className="text-sm text-text-light">
                        {format(new Date(event.startDate), 'dd MMM yyyy')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
