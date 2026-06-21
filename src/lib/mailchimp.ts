const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY || ''
const SERVER_PREFIX = process.env.MAILCHIMP_SERVER_PREFIX || 'us5'
const LIST_ID = process.env.MAILCHIMP_LIST_ID || '776104b739'

interface MailchimpCampaign {
  id: string
  web_id: number
  type: string
  create_time: string
  send_time: string
  content_type: string
  settings: {
    subject_line: string
    preview_text: string
    title: string
    from_name: string
  }
  archive_url: string
}

interface CampaignsResponse {
  campaigns: MailchimpCampaign[]
  total_items: number
}

export interface Newsletter {
  id: string
  title: string
  subject: string
  previewText: string
  sendDate: string
  archiveUrl: string
}

export interface NewsletterContent {
  html: string
}

async function mailchimpFetch<T>(endpoint: string): Promise<T> {
  const response = await fetch(`https://${SERVER_PREFIX}.api.mailchimp.com/3.0${endpoint}`, {
    headers: {
      Authorization: `Bearer ${MAILCHIMP_API_KEY}`,
    },
    next: { revalidate: 3600 },
  })

  if (!response.ok) {
    throw new Error(`Mailchimp API error: ${response.status}`)
  }

  return response.json() as Promise<T>
}

export async function getNewsletters(count = 20): Promise<Newsletter[]> {
  if (!MAILCHIMP_API_KEY) return []

  try {
    const data = await mailchimpFetch<CampaignsResponse>(
      `/campaigns?list_id=${LIST_ID}&status=sent&sort_field=send_time&sort_dir=DESC&count=${count}&fields=campaigns.id,campaigns.settings,campaigns.send_time,campaigns.archive_url`
    )

    return data.campaigns.map((campaign) => ({
      id: campaign.id,
      title: campaign.settings.title || campaign.settings.subject_line,
      subject: campaign.settings.subject_line,
      previewText: campaign.settings.preview_text,
      sendDate: campaign.send_time,
      archiveUrl: campaign.archive_url,
    }))
  } catch {
    console.error('Failed to fetch newsletters')
    return []
  }
}

export async function getNewsletterContent(campaignId: string): Promise<NewsletterContent | null> {
  if (!MAILCHIMP_API_KEY) return null

  try {
    const data = await mailchimpFetch<{ html: string }>(`/campaigns/${campaignId}/content`)
    return { html: data.html }
  } catch {
    console.error('Failed to fetch newsletter content')
    return null
  }
}
