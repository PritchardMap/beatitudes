import { ExternalLink } from 'lucide-react'
import { YouTubeIcon } from '@/components/SocialIcons'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Videos & Homilies — Catholic Church of the Beatitudes',
  description: 'Watch homilies, Mass recordings, and parish videos from the Catholic Church of the Beatitudes.',
}

const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@catholicchurchofthebeatitu3407'

interface YouTubeVideo {
  id: string
  title: string
  thumbnail: string
  publishedAt: string
}

async function getYouTubeVideos(): Promise<YouTubeVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY
  const channelId = process.env.YOUTUBE_CHANNEL_ID

  if (!apiKey || !channelId) return []

  try {
    const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=12&order=date&type=video&key=${apiKey}`
    const res = await fetch(searchUrl, { next: { revalidate: 3600 } })

    if (!res.ok) return []

    const data = await res.json()

    return data.items.map((item: { id: { videoId: string }; snippet: { title: string; thumbnails: { high: { url: string } }; publishedAt: string } }) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.high.url,
      publishedAt: item.snippet.publishedAt,
    }))
  } catch {
    return []
  }
}

export const revalidate = 3600

export default async function VideosPage() {
  const videos = await getYouTubeVideos()

  return (
    <div>
      <section className="bg-primary-dark text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Videos & Homilies</h1>
          <div className="w-16 h-1 bg-accent mx-auto" />
          <p className="text-white/70 mt-4 max-w-lg mx-auto">
            Watch our latest homilies, Mass recordings, and parish events.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {videos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video) => (
                <a
                  key={video.id}
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all"
                >
                  <div className="relative aspect-video bg-gray-100">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-text-main group-hover:text-primary transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="text-center py-8 mb-8">
                <YouTubeIcon className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-text-main mb-2">
                  Watch on YouTube
                </h2>
                <p className="text-text-light mb-6">
                  Visit our YouTube channel for homilies, Mass recordings, and parish events.
                  Once a YouTube API key is configured, videos will appear here automatically.
                </p>
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  <YouTubeIcon className="h-5 w-5" />
                  Visit Our YouTube Channel
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div className="bg-warm rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-primary-dark mb-3">Latest from our Channel</h3>
                <div className="aspect-video rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.youtube.com/embed?listType=user_uploads&list=catholicchurchofthebeatitu3407"
                    className="w-full h-full"
                    allowFullScreen
                    title="Latest videos from Catholic Church of the Beatitudes"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="text-center mt-10">
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium transition-colors"
            >
              <YouTubeIcon className="h-5 w-5" />
              View all videos on YouTube
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
