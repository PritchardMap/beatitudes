import { ArrowLeft, Calendar, ExternalLink } from 'lucide-react'
import { getNewsletters, getNewsletterContent } from '@/lib/mailchimp'
import { format } from 'date-fns'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export const revalidate = 3600

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const newsletters = await getNewsletters(50)
  const newsletter = newsletters.find((n) => n.id === id)

  return {
    title: newsletter
      ? `${newsletter.subject} — Beatitudes Newsletter`
      : 'Newsletter — Catholic Church of the Beatitudes',
  }
}

export default async function NewsletterDetailPage({ params }: Props) {
  const { id } = await params
  const [newsletters, content] = await Promise.all([
    getNewsletters(50),
    getNewsletterContent(id),
  ])

  const newsletter = newsletters.find((n) => n.id === id)

  if (!newsletter) {
    notFound()
  }

  return (
    <div>
      <section className="bg-primary-dark text-white py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/newsletter"
            className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Newsletters
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold">{newsletter.subject}</h1>
          <div className="flex items-center gap-4 mt-3 text-white/70 text-sm">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {format(new Date(newsletter.sendDate), 'dd MMMM yyyy')}
            </span>
            <a
              href={newsletter.archiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              View original
            </a>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {content?.html ? (
            <div
              className="newsletter-content bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-border overflow-hidden"
              dangerouslySetInnerHTML={{ __html: content.html }}
            />
          ) : (
            <div className="text-center py-12 bg-warm rounded-xl">
              <p className="text-text-light">
                Unable to load newsletter content.{' '}
                <a
                  href={newsletter.archiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  View on Mailchimp
                </a>
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
