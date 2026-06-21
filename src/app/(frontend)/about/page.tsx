import { Church, Heart, Users, BookOpen } from 'lucide-react'
import { getPayloadClient } from '@/lib/payload'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us — Catholic Church of the Beatitudes',
  description: 'Learn about the Catholic Church of the Beatitudes in Zwavelpoort, Pretoria.',
}

export const revalidate = 300

export default async function AboutPage() {
  let clergy = { docs: [] as { id: string; name: string; title: string; role: string; email?: string | null; photo?: unknown }[] }
  try {
    const payload = await getPayloadClient()
    clergy = await payload.find({ collection: 'clergy', sort: 'sortOrder', limit: 20 }) as unknown as typeof clergy
  } catch {
    // Database not connected yet
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary-dark text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About Our Parish</h1>
          <div className="w-16 h-1 bg-accent mx-auto" />
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none">
            <p className="text-lg text-text-light leading-relaxed mb-8">
              The Catholic Church of the Beatitudes is a vibrant and welcoming parish community
              situated in Zwavelpoort, Pretoria. We are dedicated to living out the Beatitudes
              in our daily lives, serving God and one another through worship, fellowship,
              and acts of charity.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
              <div className="text-center p-6 bg-warm rounded-xl">
                <Church className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold text-primary-dark mb-2">Worship</h3>
                <p className="text-sm text-text-light">
                  Join us for Holy Mass and the Sacraments as we grow together in faith.
                </p>
              </div>
              <div className="text-center p-6 bg-warm rounded-xl">
                <Heart className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold text-primary-dark mb-2">Community</h3>
                <p className="text-sm text-text-light">
                  A place of belonging where every person is welcomed and valued.
                </p>
              </div>
              <div className="text-center p-6 bg-warm rounded-xl">
                <BookOpen className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold text-primary-dark mb-2">Formation</h3>
                <p className="text-sm text-text-light">
                  Growing in knowledge and love of Christ through study and reflection.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-primary-dark mb-4">The Beatitudes</h2>
            <p className="text-text-light leading-relaxed mb-6">
              Beatitudes are blessings that Jesus preached in His &lsquo;Sermon on the Mount&rsquo;. He gave poor Galileans hope. Hope for a new world. Now you can have hope too.
            </p>
            <blockquote className="border-l-4 border-accent pl-6 my-8 bg-warm/50 py-4 pr-4 rounded-r-lg">
              <p className="italic text-text-light leading-relaxed">
                &ldquo;Blessed are the poor in spirit, for theirs is the kingdom of heaven.
                Blessed are those who mourn, for they shall be comforted.
                Blessed are the meek, for they shall inherit the earth.
                Blessed are those who hunger and thirst for righteousness, for they shall be satisfied.
                Blessed are the merciful, for they shall receive mercy.
                Blessed are the pure in heart, for they shall see God.
                Blessed are the peacemakers, for they shall be called children of God.&rdquo;
              </p>
              <cite className="block mt-3 text-sm font-medium text-primary-dark not-italic">
                — Matthew 5:3-9
              </cite>
            </blockquote>
            <p className="text-text-light text-sm">
              <a
                href="https://www.catholic.com/encyclopedia/beatitudes"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary-dark font-medium underline underline-offset-2 transition-colors"
              >
                For more information about the beatitudes, click here.
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Clergy */}
      {clergy.docs.length > 0 && (
        <section className="bg-warm py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Users className="h-6 w-6 text-accent" />
                <h2 className="text-3xl font-bold text-primary-dark">Our Clergy</h2>
              </div>
              <div className="w-16 h-1 bg-accent mx-auto mt-3" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {clergy.docs.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-xl p-6 shadow-sm text-center border border-border"
                >
                  <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Church className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-text-main text-lg">
                    {member.title} {member.name}
                  </h3>
                  <p className="text-accent-dark font-medium text-sm mt-1">{member.role}</p>
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="text-sm text-primary hover:underline mt-2 block"
                    >
                      {member.email}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
