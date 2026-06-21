import { BookOpen, Calendar, ExternalLink } from 'lucide-react'
import { getNewsletters } from '@/lib/mailchimp'
import { format } from 'date-fns'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Newsletter — Catholic Church of the Beatitudes',
  description: 'Read the latest newsletters from the Catholic Church of the Beatitudes, Zwavelpoort.',
}

export const revalidate = 3600

export default async function NewsletterPage() {
  const newsletters = await getNewsletters(30)

  return (
    <div>
      <section className="bg-primary-dark text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Parish Newsletter</h1>
          <div className="w-16 h-1 bg-accent mx-auto" />
          <p className="text-white/70 mt-4 max-w-lg mx-auto">
            Stay connected with the latest news, reflections, and updates from our parish.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {newsletters.length > 0 ? (
            <div className="space-y-4">
              {newsletters.map((newsletter) => (
                <Link
                  key={newsletter.id}
                  href={`/newsletter/${newsletter.id}`}
                  className="block bg-white rounded-lg p-5 shadow-sm border border-border hover:shadow-md hover:border-accent/30 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h2 className="font-semibold text-text-main group-hover:text-primary transition-colors text-lg">
                        {newsletter.subject}
                      </h2>
                      {newsletter.previewText && (
                        <p className="text-sm text-text-light mt-1 line-clamp-2">
                          {newsletter.previewText}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-3 text-sm text-text-light">
                        <Calendar className="h-4 w-4" />
                        {format(new Date(newsletter.sendDate), 'dd MMMM yyyy')}
                      </div>
                    </div>
                    <ExternalLink className="h-5 w-5 text-text-light group-hover:text-primary shrink-0 mt-1 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-warm rounded-xl">
              <BookOpen className="h-12 w-12 text-text-light mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-text-main mb-2">
                Newsletters Coming Soon
              </h2>
              <p className="text-text-light max-w-md mx-auto">
                Once the Mailchimp API is connected, newsletters will appear here automatically.
                Configure your Mailchimp API key in the admin panel under Site Settings.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
