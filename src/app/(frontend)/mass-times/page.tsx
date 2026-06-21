import { Clock, Cross, Heart, BookOpen, Video } from 'lucide-react'
import { getPayloadClient } from '@/lib/payload'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mass Times & Services — Catholic Church of the Beatitudes',
  description: 'Mass times, confession, adoration, and other services at the Catholic Church of the Beatitudes, Zwavelpoort.',
}

export const revalidate = 60

const DAY_ORDER = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

interface ServiceDoc {
  id: string
  day: string
  time: string
  type?: string | null
  label: string
  streamed?: boolean | null
  notes?: string | null
  sortOrder?: number | null
}

const typeConfig: Record<string, { icon: React.ReactNode; label: string; color: string }> = {
  mass: { icon: <Cross className="h-4 w-4" />, label: 'Holy Mass', color: 'text-accent-dark' },
  confession: { icon: <Heart className="h-4 w-4" />, label: 'Confession', color: 'text-primary' },
  adoration: { icon: <BookOpen className="h-4 w-4" />, label: 'Adoration', color: 'text-primary' },
  rosary: { icon: <BookOpen className="h-4 w-4" />, label: 'Rosary', color: 'text-primary' },
  other: { icon: <Clock className="h-4 w-4" />, label: 'Other Services', color: 'text-primary' },
}

export default async function MassTimesPage() {
  let massTimes = { docs: [] as ServiceDoc[] }
  try {
    const payload = await getPayloadClient()
    massTimes = await payload.find({ collection: 'mass-times', sort: 'sortOrder', limit: 50 }) as unknown as typeof massTimes
  } catch {
    // Database not connected yet
  }

  const sorted = massTimes.docs.sort(
    (a, b) => DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day)
  )

  // Group all services by day
  const byDay = sorted.reduce((acc, mt) => {
    if (!acc[mt.day]) acc[mt.day] = []
    acc[mt.day].push(mt)
    return acc
  }, {} as Record<string, ServiceDoc[]>)

  const orderedDays = DAY_ORDER.filter((d) => byDay[d])

  return (
    <div>
      <section className="bg-primary-dark text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Mass Times & Services</h1>
          <div className="w-16 h-1 bg-accent mx-auto" />
          <p className="text-white/70 mt-4 max-w-lg mx-auto">
            All are welcome to join us in prayer and worship.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {orderedDays.length > 0 ? (
            <div className="space-y-2">
              {orderedDays.map((day) => {
                const services = byDay[day]
                const isSunday = day === 'sunday'

                return (
                  <div
                    key={day}
                    className={`rounded-xl overflow-hidden ${
                      isSunday
                        ? 'bg-primary-dark text-white p-6 sm:p-8'
                        : 'bg-warm p-5 sm:p-6'
                    }`}
                  >
                    {/* Day header */}
                    <h2
                      className={`font-display text-xl font-bold capitalize mb-4 ${
                        isSunday ? 'text-white' : 'text-primary-dark'
                      }`}
                    >
                      {day}
                    </h2>

                    {/* Services for this day */}
                    <div className={`space-y-3 ${isSunday ? '' : ''}`}>
                      {services.map((svc) => {
                        const cfg = typeConfig[svc.type || 'other'] || typeConfig.other

                        return (
                          <div
                            key={svc.id}
                            className={`flex items-start gap-4 rounded-lg px-4 py-3 ${
                              isSunday ? 'bg-white/10' : 'bg-white/70'
                            }`}
                          >
                            {/* Time */}
                            <span
                              className={`font-display text-2xl font-bold shrink-0 w-16 ${
                                isSunday ? 'text-white' : 'text-primary-dark'
                              }`}
                            >
                              {svc.time}
                            </span>

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className={isSunday ? 'text-accent' : cfg.color}>
                                  {cfg.icon}
                                </span>
                                <span
                                  className={`font-semibold text-sm ${
                                    isSunday ? 'text-white/90' : 'text-text-main'
                                  }`}
                                >
                                  {svc.label}
                                </span>
                              </div>
                              {svc.notes && (
                                <p
                                  className={`text-xs mt-1 ${
                                    isSunday ? 'text-white/50' : 'text-text-light'
                                  }`}
                                >
                                  {svc.notes}
                                </p>
                              )}
                            </div>

                            {/* Streamed badge */}
                            {svc.streamed && (
                              <span
                                className={`inline-flex items-center gap-1.5 text-xs font-medium shrink-0 px-2 py-1 rounded-full ${
                                  isSunday
                                    ? 'bg-accent/20 text-accent'
                                    : 'bg-accent/10 text-accent-dark'
                                }`}
                              >
                                <Video className="h-3 w-3" />
                                <span className="hidden sm:inline">Live</span>
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Clock className="h-12 w-12 text-text-light mx-auto mb-4" />
              <p className="text-text-light text-lg">
                Mass times are being updated. Please check back soon or contact the parish office.
              </p>
            </div>
          )}

          <div className="mt-12 bg-warm rounded-xl p-6 border border-border">
            <h3 className="font-display font-semibold text-primary-dark mb-2">Important Notes</h3>
            <ul className="text-sm text-text-light space-y-2">
              <li>• Mass times may change on public holidays and during special liturgical seasons.</li>
              <li>• Please arrive a few minutes early to prepare for worship.</li>
              <li>• For special Mass requests or sacramental enquiries, please contact the parish office.</li>
              <li>• Services marked with <Video className="h-3 w-3 inline text-accent-dark" /> are livestreamed on our YouTube channel.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
