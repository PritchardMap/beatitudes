import type { Payload } from 'payload'

export async function seed(payload: Payload) {
  payload.logger.info('Seeding database...')

  // --- Mass Times ---
  const massTimes = [
    { label: 'Monday Evening Mass', day: 'monday', time: '18:00', type: 'mass', streamed: true, sortOrder: 1 },
    { label: 'Tuesday Evening Mass', day: 'tuesday', time: '18:00', type: 'mass', streamed: true, sortOrder: 2 },
    { label: 'Thursday Evening Mass', day: 'thursday', time: '18:00', type: 'mass', streamed: false, sortOrder: 3 },
    { label: 'Friday Evening Mass', day: 'friday', time: '18:00', type: 'mass', streamed: true, sortOrder: 5 },
    { label: 'Saturday Morning Mass', day: 'saturday', time: '09:00', type: 'mass', streamed: true, notes: 'Also on public holidays', sortOrder: 6 },
    { label: 'Sunday Morning Mass', day: 'sunday', time: '07:30', type: 'mass', streamed: true, sortOrder: 7 },
    { label: 'Sunday Mid-Morning Mass', day: 'sunday', time: '10:00', type: 'mass', streamed: false, sortOrder: 8 },
    { label: 'Friday Exposition', day: 'friday', time: '17:00', type: 'adoration', streamed: true, sortOrder: 4 },
    { label: 'Friday Confessions', day: 'friday', time: '17:00', type: 'confession', notes: 'During Exposition (17:00 - 18:00)', sortOrder: 4 },
    { label: 'Bible Study (Tuesday)', day: 'tuesday', time: '19:15', type: 'other', notes: 'Online — WhatsApp Fr. Chris for access codes', sortOrder: 9 },
    { label: 'Bible Study (Friday)', day: 'friday', time: '10:30', type: 'other', notes: 'Online — WhatsApp Fr. Chris for access codes', sortOrder: 10 },
    { label: 'Catechism (Grades 1-11)', day: 'sunday', time: '08:45', type: 'other', notes: 'Sundays 08:45 - 09:45 during school terms', sortOrder: 11 },
    { label: 'RCIA', day: 'thursday', time: '19:30', type: 'other', notes: 'Rite of Christian Initiation for Adults', sortOrder: 12 },
  ]

  for (const mt of massTimes) {
    const existing = await payload.find({
      collection: 'mass-times',
      where: { label: { equals: mt.label } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({ collection: 'mass-times', data: mt })
      payload.logger.info(`  Created mass-time: ${mt.label}`)
    } else {
      payload.logger.info(`  Skipped (exists): ${mt.label}`)
    }
  }

  // --- Clergy ---
  const clergy = [
    { name: 'Chris', title: 'Fr.', role: 'Parish Priest', sortOrder: 1 },
  ]

  for (const c of clergy) {
    const existing = await payload.find({
      collection: 'clergy',
      where: { name: { equals: c.name } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({ collection: 'clergy', data: c })
      payload.logger.info(`  Created clergy: ${c.title} ${c.name}`)
    } else {
      payload.logger.info(`  Skipped (exists): ${c.title} ${c.name}`)
    }
  }

  // --- Ministries ---
  const ministries = [
    {
      name: 'Caritas',
      contactEmail: 'secretary@beatitudes.org.za',
      sortOrder: 1,
    },
    {
      name: 'Catechism & RCIA',
      contactName: 'Irene De Gouveia',
      contactPhone: '082 927 5112',
      contactEmail: 'degouv@vodamail.co.za',
      contactNote: 'Speak with Irene after Mass',
      sortOrder: 2,
    },
    {
      name: 'Choir',
      contactName: 'Abe Temane',
      contactPhone: '083 453 6443',
      contactNote: 'Speak with Abe after 10:00am Sunday Mass',
      sortOrder: 3,
    },
    {
      name: 'Eucharistic Ministers',
      contactName: 'Valdi',
      contactPhone: '082 448 6537',
      contactNote: 'Reach out after the 07:30am Sunday Mass',
      sortOrder: 4,
    },
    {
      name: 'Media',
      contactName: 'Charles',
      contactPhone: '082 591 9927',
      contactEmail: 'cscmssanders06@gmail.com',
      contactNote: 'After 07:30am Sunday Masses, or contact AV room 24hrs before events',
      sortOrder: 5,
    },
    {
      name: 'Readers',
      sortOrder: 6,
    },
    {
      name: 'Sacristans & Altar Servers',
      sortOrder: 7,
    },
  ]

  for (const m of ministries) {
    const existing = await payload.find({
      collection: 'ministries',
      where: { name: { equals: m.name } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({ collection: 'ministries', data: m })
      payload.logger.info(`  Created ministry: ${m.name}`)
    } else {
      payload.logger.info(`  Skipped (exists): ${m.name}`)
    }
  }

  // --- Announcements (by category) ---
  const announcements = [
    {
      title: 'Beyond Beatitudes Bash',
      category: 'fundraising',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Save the date: 13 September 2026. Adults R200, Kids U12 R50. Live music, market stalls, raffle, spitbraai, slushies, candyfloss, clamber club, pony rides, and games. Tickets on sale from 21 June 2026. Bash Market Stalls = R300 per stall. Volunteers and donations needed! For donations towards the raffle or bash event, please contact Irene (082 558 7387) or Carol (083 470 3608).' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      eventDate: '2026-09-13',
      pinned: true,
      status: 'published',
    },
    {
      title: 'First Holy Communion',
      category: 'sacraments',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'First Holy Communion dates: 20 September 2026 and 11 October 2026. Faith Level 4 meeting with Fr Chris on Sunday 24th May at 9:00-10:00. Parents of catch-up classes and those whose children will be receiving their First Holy Communion must attend.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      eventDate: '2026-09-20',
      status: 'published',
    },
    {
      title: 'Confirmation 2026',
      category: 'sacraments',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Confirmation date: 4 October 2026.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      eventDate: '2026-10-04',
      status: 'published',
    },
    {
      title: 'Next Baptism Prep',
      category: 'sacraments',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Next Baptism Prep: 11 July 2026. Please email Debbie for more information.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      eventDate: '2026-07-11',
      contactInfo: { contactName: 'Debbie', contactEmail: 'secretary@beatitudes.org.za' },
      status: 'published',
    },
    {
      title: 'Catechism 2026 — Term 2',
      category: 'education',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Catechism Term 2 dates: 14 and 21 June. Catechism Coordinator: Matsunke — 083 423 1032. Sundays 08:50–09:50, Grade 1 to Grade 11.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      contactInfo: { contactName: 'Matsunke', contactPhone: '083 423 1032' },
      status: 'published',
    },
    {
      title: 'RCIA — New Group Starting',
      category: 'education',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Rite of Christian Initiation of Adults (RCIA). New group starts in June 2026. Thursdays 19:30–20:30. Contact Anthony on 082 940 2608 (WhatsApp) for registration.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      contactInfo: { contactName: 'Anthony', contactPhone: '082 940 2608' },
      status: 'published',
    },
    {
      title: 'Knights of Da Gama Blanket Drive',
      category: 'outreach',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'The KODG will be visiting during both masses on Sunday the 14th of June for their 2026 Winter Blanket Fundraising Campaign.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      eventDate: '2026-06-14',
      status: 'published',
    },
    {
      title: 'Archdiocesan Youth Day',
      category: 'youth',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Date: 16 June 2026, 07:00–17:00. Venue: Sizanani Village, Bronkhorstspruit. Cost: R40 per person. For more information and queries, contact Sr Lebogang Matjeke on 083 431 3769.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      eventDate: '2026-06-16',
      contactInfo: { contactName: 'Sr Lebogang Matjeke', contactPhone: '083 431 3769' },
      status: 'published',
    },
    {
      title: 'Accommodation Needed',
      category: 'community',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'A couple and 3 children are in need of permanent accommodation in the area. If anyone has or knows of a place, please contact Debbie via email or WhatsApp on 082 586 8189.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      pinned: true,
      contactInfo: { contactName: 'Debbie', contactPhone: '082 586 8189', contactEmail: 'secretary@beatitudes.org.za' },
      status: 'published',
    },
    {
      title: 'Eastern Deanery Day',
      category: 'deanery',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Hosted by the Church of the Beatitudes, Zwavelpoort. Main Celebrant: Archbishop Dabula Mpako. Co-Celebrant: Auxiliary Bishop Masilo John Selemela. 9 AM: Adoration and Confessions. 10 AM: Rosary Procession. 11 AM: Holy Mass. Mass will be followed by an afternoon filled with fun and fellowship. Show your deanery pride by wearing the Deanery color: Yellow.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      pinned: true,
      status: 'published',
    },
    {
      title: 'Ngome Trip',
      category: 'general',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Christ The King Parish (Queenswood) is organising a trip to Ngome. Cost: R2200 per person includes transport, meals and accommodation. Date: 18th September 2026. Contact: Angela — 012 333 4738.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      eventDate: '2026-09-18',
      contactInfo: { contactName: 'Angela', contactPhone: '012 333 4738' },
      status: 'published',
    },
    {
      title: 'Altar Serving Practice',
      category: 'general',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Contact Manny on 082 321 9037.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      contactInfo: { contactName: 'Manny', contactPhone: '082 321 9037' },
      status: 'published',
    },
    {
      title: 'Tea Duty — June/July 2026',
      category: 'tea-duty',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: '14 June — CWL. 21 June — Faith Level 4. 28 June — Zone 6 (Equestria). 5 July — Sacred Heart. 12 July — ET Zone (St Christopher). 19 July — Zone 1 (St Francis).' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      status: 'published',
    },
    {
      title: 'Marriage Preparation',
      category: 'sacraments',
      content: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Please contact Debbie immediately after engagement to arrange dates to meet with Fr Chris. 9 months minimum preparation required.' }], version: 1 }], direction: null, format: '', indent: 0, version: 1 } },
      date: '2026-06-14',
      contactInfo: { contactName: 'Debbie', contactEmail: 'secretary@beatitudes.org.za' },
      status: 'published',
    },
  ]

  for (const a of announcements) {
    const existing = await payload.find({
      collection: 'announcements',
      where: { title: { equals: a.title } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({ collection: 'announcements', data: a })
      payload.logger.info(`  Created announcement: ${a.title}`)
    } else {
      payload.logger.info(`  Skipped (exists): ${a.title}`)
    }
  }

  // --- Mass Intentions (week of 14 June 2026) ---
  const massIntentionWeek = {
    weekLabel: 'Week of 14–20 June 2026',
    weekStartDate: '2026-06-14',
    status: 'published',
    intentions: [
      { day: 'sunday', time: '07:30', intentionType: 'anniversary', names: 'Lyn & Mike Leask', notes: '55th Wedding Anniversary' },
      { day: 'sunday', time: '07:30', intentionType: 'repose', names: '+Manuel Fernandes' },
      { day: 'sunday', time: '07:30', intentionType: 'repose', names: '+Ivy Mary Ambrose' },
      { day: 'sunday', time: '07:30', intentionType: 'repose', names: '+Augustine Peter Ambrose' },
      { day: 'sunday', time: '07:30', intentionType: 'special', names: 'Fr Chris', notes: 'Special Intention' },
      { day: 'sunday', time: '07:30', intentionType: 'birthday', names: 'Warren van der Merwe', notes: 'Birthday Intention (17 June)' },
      { day: 'sunday', time: '10:00', intentionType: 'repose', names: '+Fernanda Lopes' },
      { day: 'sunday', time: '10:00', intentionType: 'repose', names: '+Ivy Mary Ambrose' },
      { day: 'sunday', time: '10:00', intentionType: 'repose', names: '+Augustine Peter Ambrose' },
      { day: 'sunday', time: '10:00', intentionType: 'general', names: 'St Michael the Archangel' },
      { day: 'monday', time: '18:00', intentionType: 'general' },
      { day: 'tuesday', time: '09:00', intentionType: 'general', notes: 'Youth Day' },
      { day: 'wednesday', time: '—', intentionType: 'no-mass', notes: 'No Mass' },
      { day: 'thursday', time: '18:00', intentionType: 'general' },
      { day: 'friday', time: '17:00', intentionType: 'exposition', notes: 'Exposition' },
      { day: 'friday', time: '18:00', intentionType: 'repose', names: '+Fatima & Gabriel Caldeira', notes: 'Lyn & Mike Leask — 55th Wedding anniversary' },
      { day: 'saturday', time: '09:00', intentionType: 'general', notes: 'Sacred Heart Enrollment' },
      { day: 'saturday', time: '15:00', intentionType: 'general', notes: "Men's Mass" },
    ],
  }

  const existingIntention = await payload.find({
    collection: 'mass-intentions',
    where: { weekLabel: { equals: massIntentionWeek.weekLabel } },
    limit: 1,
  })
  if (existingIntention.docs.length === 0) {
    await payload.create({ collection: 'mass-intentions', data: massIntentionWeek })
    payload.logger.info(`  Created mass intentions: ${massIntentionWeek.weekLabel}`)
  } else {
    payload.logger.info(`  Skipped (exists): ${massIntentionWeek.weekLabel}`)
  }

  // --- Prayer List (Sick & Housebound) ---
  const prayerNames = [
    'Rob Van der Walt',
    'Denise van der Venter',
    'Noah and Zoe Dias',
    'Fr Peter Switala',
    'Richard Baker',
    'Thoko Mkhabela',
    'Elizabeth Rakgadi',
    'Maria Lopes',
    'Elizabeth Mkuchane',
    'Georgina Hilda Will',
    'Frank Schneider',
    'Fr Martin Aye Ngwe',
    'Colleen Radley',
  ]

  for (let i = 0; i < prayerNames.length; i++) {
    const name = prayerNames[i]
    const existing = await payload.find({
      collection: 'prayer-list',
      where: { name: { equals: name } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({
        collection: 'prayer-list',
        data: { name, category: 'sick', active: true, sortOrder: i + 1 },
      })
      payload.logger.info(`  Created prayer list entry: ${name}`)
    } else {
      payload.logger.info(`  Skipped (exists): ${name}`)
    }
  }

  // --- Site Settings ---
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      churchName: 'Catholic Church of the Beatitudes',
      tagline: 'Zwavelpoort, Pretoria',
      contact: {
        email: 'secretary@beatitudes.org.za',
      },
      social: {
        facebook: 'https://www.facebook.com/beatitudesZWP/',
        youtube: 'https://www.youtube.com/@catholicchurchofthebeatitu3407',
      },
    },
  })
  payload.logger.info('  Updated site settings')

  payload.logger.info('Seeding complete!')
}
