import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ChevronRight, BookOpen, Video, Heart } from 'lucide-react'
import { getPayloadClient } from '@/lib/payload'
import { format } from 'date-fns'

const DAY_ORDER = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

export const revalidate = 60

interface MassTimeDoc {
  id: string
  day: string
  time: string
  type?: string | null
  label: string
  streamed?: boolean | null
  notes?: string | null
  sortOrder?: number | null
}

interface AnnouncementDoc {
  id: string
  title: string
  category: string
  date: string
  eventDate?: string | null
  pinned?: boolean | null
  contactInfo?: {
    contactName?: string | null
    contactPhone?: string | null
    contactEmail?: string | null
  } | null
}

interface EventDoc {
  id: string
  title: string
  startDate: string
  endDate?: string | null
  location?: string | null
}

interface MassIntentionEntry {
  day: string
  time: string
  intentionType: string
  names?: string | null
  notes?: string | null
}

interface MassIntentionDoc {
  id: string
  weekLabel: string
  weekStartDate: string
  intentions: MassIntentionEntry[]
}

interface PrayerListDoc {
  id: string
  name: string
  category: string
  active: boolean
}

type PaginatedResult<T> = { docs: T[]; totalDocs: number }

const CATEGORY_TAG: Record<string, string> = {
  sacraments: 'Sacraments',
  education: 'Formation',
  fundraising: 'Fundraising',
  community: 'Community',
  youth: 'Youth',
  outreach: 'Outreach',
  deanery: 'Deanery',
  'tea-duty': 'Tea Duty',
  general: 'News',
}

const INTENTION_LABELS: Record<string, string> = {
  parish: 'For the Parish',
  repose: 'RIP',
  birthday: 'Birthday',
  anniversary: 'Anniversary',
  special: 'Special Intention',
  general: '',
  exposition: 'Exposition',
  'no-mass': 'No Mass',
}

async function fetchData() {
  try {
    const payload = await getPayloadClient()
    const [massTimes, announcements, events, massIntentions, prayerList] = await Promise.all([
      payload.find({ collection: 'mass-times', sort: 'sortOrder', limit: 20 }),
      payload.find({
        collection: 'announcements',
        where: { status: { equals: 'published' } },
        sort: '-pinned,-date',
        limit: 20,
      }),
      payload.find({
        collection: 'events',
        where: {
          status: { equals: 'published' },
          startDate: { greater_than_equal: new Date().toISOString() },
        },
        sort: 'startDate',
        limit: 3,
      }),
      payload.find({
        collection: 'mass-intentions',
        where: { status: { equals: 'published' } },
        sort: '-weekStartDate',
        limit: 1,
      }),
      payload.find({
        collection: 'prayer-list',
        where: { active: { equals: true } },
        sort: 'sortOrder',
        limit: 50,
      }),
    ])
    return {
      massTimes: massTimes as unknown as PaginatedResult<MassTimeDoc>,
      announcements: announcements as unknown as PaginatedResult<AnnouncementDoc>,
      events: events as unknown as PaginatedResult<EventDoc>,
      massIntentions: massIntentions as unknown as PaginatedResult<MassIntentionDoc>,
      prayerList: prayerList as unknown as PaginatedResult<PrayerListDoc>,
    }
  } catch {
    return {
      massTimes: { docs: [] as MassTimeDoc[], totalDocs: 0 },
      announcements: { docs: [] as AnnouncementDoc[], totalDocs: 0 },
      events: { docs: [] as EventDoc[], totalDocs: 0 },
      massIntentions: { docs: [] as MassIntentionDoc[], totalDocs: 0 },
      prayerList: { docs: [] as PrayerListDoc[], totalDocs: 0 },
    }
  }
}

export default async function HomePage() {
  const { massTimes, announcements, events, massIntentions, prayerList } = await fetchData()

  const sortedMassTimes = massTimes.docs.sort(
    (a, b) => DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day)
  )
  const masses = sortedMassTimes.filter((mt) => mt.type === 'mass')
  const byDay = masses.reduce((acc, mt) => {
    if (!acc[mt.day]) acc[mt.day] = []
    acc[mt.day].push(mt)
    return acc
  }, {} as Record<string, MassTimeDoc[]>)

  const sundayMasses = byDay['sunday'] || []
  const weekdayEntries = Object.entries(byDay).filter(([day]) => day !== 'sunday')

  const pinnedAnnouncements = announcements.docs.filter((a) => a.pinned)
  const regularAnnouncements = announcements.docs.filter((a) => !a.pinned)

  const currentIntentions = massIntentions.docs[0] || null
  const intentionsByDay = currentIntentions
    ? currentIntentions.intentions.reduce((acc, i) => {
        if (!acc[i.day]) acc[i.day] = []
        acc[i.day].push(i)
        return acc
      }, {} as Record<string, MassIntentionEntry[]>)
    : {}
  const intentionDays = DAY_ORDER.filter((d) => intentionsByDay[d])

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-primary-dark">
        <div className="absolute inset-0">
          <Image
            src="/zwavelpoort-church-hero.jpg"
            alt="Church of the Beatitudes, Zwavelpoort"
            fill
            className="object-cover object-center opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-r from-primary-dark via-primary-dark/90 to-primary-dark/70" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-sans text-accent-light text-xs tracking-[0.25em] uppercase mb-4">
              Catholic Church of the Beatitudes
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              Welcome to the
              <br />
              Church of the Beatitudes.
            </h1>
            <p className="text-white/50 text-sm tracking-wide mt-2">Zwavelpoort, Pretoria</p>

            <blockquote className="mt-6 max-w-lg">
              <p className="text-white/70 italic text-lg leading-relaxed">
                &ldquo;Blessed are the poor in spirit, for theirs is the kingdom of heaven.&rdquo;
              </p>
              <cite className="not-italic text-accent text-sm font-medium mt-1 block">
                Matthew 5:3
              </cite>
            </blockquote>

            <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-lg mt-5">
              Beatitudes are blessings that Jesus preached in His &lsquo;Sermon on the Mount&rsquo;. He gave poor Galileans hope. Hope for a new world. Now you can have hope too.
            </p>
            <p className="mt-2">
              <a
                href="https://www.catholic.com/encyclopedia/beatitudes"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-light text-sm font-medium underline underline-offset-2 transition-colors"
              >
                For more information about the beatitudes, click here.
              </a>
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <Link
                href="/mass-times"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-primary-dark font-semibold px-5 py-2.5 rounded transition-colors text-sm"
              >
                <Clock className="h-4 w-4" />
                Mass Times
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white font-medium px-5 py-2.5 rounded border border-white/20 hover:border-white/40 transition-colors text-sm"
              >
                About Our Parish
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mass Times Strip ── */}
      <section className="bg-(--white) border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-12">
            {/* Sunday — featured */}
            {sundayMasses.length > 0 && (
              <div className="shrink-0">
                <h2 className="font-display text-lg font-bold text-primary-dark mb-3">Sunday Mass</h2>
                <div className="flex gap-3">
                  {sundayMasses.map((mt) => (
                    <div
                      key={mt.id}
                      className="bg-primary-dark rounded-lg px-5 py-3 text-center min-w-22"
                    >
                      <span className="font-display text-2xl font-bold text-white block">{mt.time}</span>
                      <span className="text-white/50 text-xs flex items-center justify-center gap-1 mt-0.5">
                        {mt.streamed && <Video className="h-3 w-3 text-accent" />}
                        {mt.streamed ? 'Livestreamed' : 'Mass'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Weekdays — compact horizontal */}
            {weekdayEntries.length > 0 && (
              <div className="flex-1 min-w-0">
                <h2 className="font-display text-lg font-bold text-primary-dark mb-3">Weekday Masses</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-2">
                  {weekdayEntries.map(([day, times]) => (
                    <div key={day} className="flex items-baseline gap-2">
                      <span className="text-accent-dark font-semibold capitalize text-sm w-16 shrink-0">
                        {day.slice(0, 3)}
                      </span>
                      <span className="font-display text-lg font-bold text-primary-dark">
                        {times.map((mt) => mt.time).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-text-light text-xs mt-3">
                  Friday: Exposition at 17:00 &middot; Confessions during Exposition
                </p>
              </div>
            )}

            <Link
              href="/mass-times"
              className="hidden lg:inline-flex items-center gap-1 text-primary hover:text-primary-dark font-medium text-sm shrink-0 self-end"
            >
              All services
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Pinned / Featured Announcements ── */}
      {pinnedAnnouncements.length > 0 && (
        <section className="bg-warm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pinnedAnnouncements.map((a) => (
                <article
                  key={a.id}
                  className="bg-(--white) rounded-lg p-5 sm:p-6 relative overflow-hidden group hover:shadow-sm transition-shadow"
                >
                  <span className="inline-block text-[10px] font-semibold tracking-[0.15em] uppercase text-accent-dark bg-accent/10 px-2 py-0.5 rounded mb-3">
                    {CATEGORY_TAG[a.category] || 'News'}
                  </span>
                  <h3 className="font-display text-xl font-bold text-primary-dark leading-snug">
                    {a.title}
                  </h3>
                  {a.eventDate && (
                    <p className="flex items-center gap-1.5 text-sm text-accent-dark font-medium mt-2">
                      <Calendar className="h-3.5 w-3.5" />
                      {format(new Date(a.eventDate), 'dd MMMM yyyy')}
                    </p>
                  )}
                  {a.contactInfo?.contactName && (
                    <p className="text-xs text-text-light mt-2">
                      Contact: {a.contactInfo.contactName}
                      {a.contactInfo.contactPhone && ` — ${a.contactInfo.contactPhone}`}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Main Bulletin: Announcements + Sidebar ── */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Announcements column */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-primary-dark mb-6">
                Parish Announcements
              </h2>

              {regularAnnouncements.length > 0 ? (
                <div className="space-y-1">
                  {regularAnnouncements.map((a, i) => (
                    <article
                      key={a.id}
                      className={`py-4 ${i < regularAnnouncements.length - 1 ? 'border-b border-border' : ''}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-accent-dark">
                              {CATEGORY_TAG[a.category] || 'News'}
                            </span>
                            <span className="text-border">&middot;</span>
                            <span className="text-xs text-text-light">
                              {format(new Date(a.date), 'dd MMM')}
                            </span>
                          </div>
                          <h3 className="font-display text-base font-semibold text-text-main leading-snug">
                            {a.title}
                          </h3>
                          {(a.eventDate || a.contactInfo?.contactName) && (
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs text-text-light">
                              {a.eventDate && (
                                <span className="flex items-center gap-1 text-primary-dark font-medium">
                                  <Calendar className="h-3 w-3" />
                                  {format(new Date(a.eventDate), 'dd MMM yyyy')}
                                </span>
                              )}
                              {a.contactInfo?.contactName && (
                                <span>
                                  {a.contactInfo.contactName}
                                  {a.contactInfo.contactPhone && ` — ${a.contactInfo.contactPhone}`}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-text-light">No announcements at the moment.</p>
              )}
            </div>

            {/* Sidebar: Events + Mass Intentions */}
            <aside className="lg:col-span-5 space-y-10">
              {/* Upcoming Events */}
              <div>
                <h2 className="font-display text-lg font-bold text-primary-dark mb-4">
                  Upcoming Events
                </h2>
                {events.docs.length > 0 ? (
                  <div className="space-y-3">
                    {events.docs.map((event) => (
                      <div
                        key={event.id}
                        className="bg-warm rounded-lg p-4 flex gap-4 items-start"
                      >
                        <div className="bg-primary-dark rounded text-center px-2.5 py-1.5 shrink-0 min-w-14">
                          <span className="font-display text-xl font-bold text-white block leading-none">
                            {format(new Date(event.startDate), 'dd')}
                          </span>
                          <span className="text-accent text-[10px] font-semibold uppercase tracking-wider">
                            {format(new Date(event.startDate), 'MMM')}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-semibold text-text-main text-sm leading-snug">
                            {event.title}
                          </h3>
                          <p className="text-xs text-text-light mt-1 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {format(new Date(event.startDate), 'HH:mm')}
                            {event.location && ` · ${event.location}`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-text-light text-sm">No upcoming events.</p>
                )}
                <Link
                  href="/events"
                  className="inline-flex items-center gap-1 text-primary hover:text-primary-dark font-medium transition-colors text-sm mt-4"
                >
                  View all events
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Mass Intentions */}
              {currentIntentions && (
                <div>
                  <h2 className="font-display text-lg font-bold text-primary-dark mb-1">
                    Mass Intentions
                  </h2>
                  <p className="text-xs text-text-light mb-4">{currentIntentions.weekLabel}</p>

                  <div className="text-sm space-y-0">
                    {intentionDays.map((day, di) => (
                      <div
                        key={day}
                        className={`py-2.5 ${di < intentionDays.length - 1 ? 'border-b border-border/60' : ''}`}
                      >
                        <div className="space-y-1">
                          {intentionsByDay[day].map((intention, j) => (
                            <div key={j} className="flex items-baseline gap-2 leading-snug">
                              {j === 0 ? (
                                <span className="text-accent-dark font-semibold capitalize w-10 shrink-0 text-xs tracking-wide">
                                  {day.slice(0, 3)}
                                </span>
                              ) : (
                                <span className="w-10 shrink-0" />
                              )}
                              <span className="text-primary-dark font-display font-bold w-11 shrink-0 text-sm">
                                {intention.intentionType === 'no-mass' ? '' : intention.time === '—' ? '' : intention.time}
                              </span>
                              <span className="flex-1 text-text-main text-sm">
                                {intention.intentionType === 'no-mass' ? (
                                  <span className="italic text-text-light">No Mass</span>
                                ) : (
                                  <>
                                    {intention.names && <span className="font-medium">{intention.names}</span>}
                                    {INTENTION_LABELS[intention.intentionType] && (
                                      <span className="text-text-light">
                                        {intention.names ? ' — ' : ''}
                                        {INTENTION_LABELS[intention.intentionType]}
                                      </span>
                                    )}
                                    {intention.notes && !INTENTION_LABELS[intention.intentionType] && (
                                      <span className="text-text-light">{intention.notes}</span>
                                    )}
                                  </>
                                )}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* ── Community: Caritas + Prayer List ── */}
      <section className="bg-warm border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Caritas */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-primary-dark mb-2">
                Caritas Community Outreach
              </h2>
              <p className="text-text-light text-sm leading-relaxed max-w-lg mb-6">
                If you know of someone in our parish struggling during these difficult times, please reach out to Caritas and we will do our best to lend a helping hand.
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-md">
                <div className="rounded-lg overflow-hidden">
                  <Image
                    src="/caritas-dignity-pack.png"
                    alt="Caritas Dignity Pack — donate sanitary pads, toothbrush, toothpaste, soap, and body cream"
                    width={500}
                    height={500}
                    className="w-full h-auto"
                  />
                </div>
                <div className="rounded-lg overflow-hidden">
                  <Image
                    src="/caritas-feed-a-family.png"
                    alt="Caritas Feed a Family — donate rice, maize meal, oil, packet soup, lentils, pasta, tinned fish, and baked beans"
                    width={498}
                    height={502}
                    className="w-full h-auto"
                  />
                </div>
              </div>
              <p className="text-xs text-text-light mt-4">
                Drop donations at the Caritas corner at the back of the church.
                Contact{' '}
                <a href="mailto:secretary@beatitudes.org.za" className="text-primary hover:text-primary-dark underline">
                  secretary@beatitudes.org.za
                </a>
              </p>
            </div>

            {/* Prayer List */}
            {prayerList.docs.length > 0 && (
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="h-4 w-4 text-accent-dark" />
                  <h2 className="font-display text-lg font-bold text-primary-dark">
                    Prayers for the Sick &amp; Housebound
                  </h2>
                </div>
                <p className="text-text-main text-sm leading-relaxed">
                  {prayerList.docs.map((p) => p.name).join(', ')}
                  {' & Caregivers'}
                </p>
                <p className="text-xs text-text-light mt-3">
                  To add someone, email{' '}
                  <a href="mailto:secretary@beatitudes.org.za" className="text-primary hover:text-primary-dark underline">
                    secretary@beatitudes.org.za
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="bg-primary-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <BookOpen className="h-6 w-6 text-accent shrink-0" />
              <div>
                <h2 className="font-display text-xl font-bold text-white">Parish Newsletter</h2>
                <p className="text-white/50 text-sm mt-0.5">
                  Reflections, updates, and upcoming events.
                </p>
              </div>
            </div>
            <Link
              href="/newsletter"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-primary-dark font-semibold px-5 py-2.5 rounded transition-colors text-sm shrink-0"
            >
              Read Newsletters
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
