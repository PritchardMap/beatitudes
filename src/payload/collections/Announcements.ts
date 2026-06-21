import type { CollectionConfig } from 'payload'

export const Announcements: CollectionConfig = {
  slug: 'announcements',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'date', 'status'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'general',
      options: [
        { label: 'General', value: 'general' },
        { label: 'Sacraments', value: 'sacraments' },
        { label: 'Education & Formation', value: 'education' },
        { label: 'Community', value: 'community' },
        { label: 'Fundraising & Donations', value: 'fundraising' },
        { label: 'Youth', value: 'youth' },
        { label: 'Outreach', value: 'outreach' },
        { label: 'Deanery', value: 'deanery' },
        { label: 'Tea Duty', value: 'tea-duty' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'date',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'dd MMM yyyy',
        },
      },
    },
    {
      name: 'eventDate',
      type: 'date',
      admin: {
        description: 'If this announcement relates to a specific upcoming date (e.g. Baptism Prep, Confirmation)',
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'dd MMM yyyy',
        },
      },
    },
    {
      name: 'contactInfo',
      type: 'group',
      admin: {
        description: 'Optional contact details for this announcement',
      },
      fields: [
        {
          name: 'contactName',
          type: 'text',
        },
        {
          name: 'contactPhone',
          type: 'text',
        },
        {
          name: 'contactEmail',
          type: 'email',
        },
      ],
    },
    {
      name: 'pinned',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Pinned announcements appear at the top of the list and on the home page',
      },
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      defaultValue: 'draft',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
