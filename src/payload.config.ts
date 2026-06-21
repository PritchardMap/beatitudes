import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

import { Users } from './payload/collections/Users'
import { Pages } from './payload/collections/Pages'
import { Announcements } from './payload/collections/Announcements'
import { Events } from './payload/collections/Events'
import { MassTimes } from './payload/collections/MassTimes'
import { Clergy } from './payload/collections/Clergy'
import { Media } from './payload/collections/Media'
import { Gallery } from './payload/collections/Gallery'
import { Ministries } from './payload/collections/Ministries'
import { MassIntentions } from './payload/collections/MassIntentions'
import { PrayerList } from './payload/collections/PrayerList'
import { SiteSettings } from './payload/globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' — Beatitudes Admin',
    },
  },
  collections: [Users, Pages, Announcements, Events, MassTimes, MassIntentions, Clergy, Media, Gallery, Ministries, PrayerList],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'beatitudes-dev-secret-change-me',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [
    seoPlugin({
      collections: ['pages', 'events'],
      uploadsCollection: 'media',
    }),
    ...(process.env.BLOB_READ_WRITE_TOKEN
      ? [
          vercelBlobStorage({
            collections: {
              media: true,
            },
            token: process.env.BLOB_READ_WRITE_TOKEN,
          }),
        ]
      : []),
  ],
})
