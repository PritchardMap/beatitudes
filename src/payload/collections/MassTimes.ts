import type { CollectionConfig } from 'payload'

export const MassTimes: CollectionConfig = {
  slug: 'mass-times',
  admin: {
    useAsTitle: 'label',
    defaultColumns: ['label', 'day', 'time', 'type'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
      admin: {
        description: 'e.g. "Sunday Morning Mass", "Wednesday Evening Mass"',
      },
    },
    {
      name: 'day',
      type: 'select',
      required: true,
      options: [
        { label: 'Monday', value: 'monday' },
        { label: 'Tuesday', value: 'tuesday' },
        { label: 'Wednesday', value: 'wednesday' },
        { label: 'Thursday', value: 'thursday' },
        { label: 'Friday', value: 'friday' },
        { label: 'Saturday', value: 'saturday' },
        { label: 'Sunday', value: 'sunday' },
      ],
    },
    {
      name: 'time',
      type: 'text',
      required: true,
      admin: {
        description: 'e.g. "08:00", "17:30"',
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Mass', value: 'mass' },
        { label: 'Confession', value: 'confession' },
        { label: 'Adoration', value: 'adoration' },
        { label: 'Rosary', value: 'rosary' },
        { label: 'Other', value: 'other' },
      ],
      defaultValue: 'mass',
    },
    {
      name: 'streamed',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Is this service livestreamed?',
      },
    },
    {
      name: 'notes',
      type: 'text',
      admin: {
        description: 'Optional notes, e.g. "Followed by Benediction"',
      },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first',
      },
    },
  ],
}
