import { getPayload } from 'payload'
import config from '@payload-config'
import { seed } from '@/payload/seed'

export async function POST() {
  if (process.env.NODE_ENV === 'production') {
    return Response.json({ error: 'Seed is disabled in production' }, { status: 403 })
  }

  const payload = await getPayload({ config })
  await seed(payload)

  return Response.json({ success: true, message: 'Database seeded successfully' })
}
