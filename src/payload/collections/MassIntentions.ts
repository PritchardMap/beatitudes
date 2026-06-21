import type { CollectionConfig } from 'payload'

export const MassIntentions: CollectionConfig = {
  slug: 'mass-intentions',
  admin: {
    useAsTitle: 'weekLabel',
    defaultColumns: ['weekLabel', 'weekStartDate', 'status'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'weekLabel',
      type: 'text',
      required: true,
      admin: {
        description: 'e.g. "Week of 14–20 June 2026"',
      },
    },
    {
      name: 'weekStartDate',
      type: 'date',
      required: true,
      admin: {
        description: 'The Sunday that starts this week',
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'dd MMM yyyy',
        },
      },
    },
    {
      name: 'intentions',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'day',
          type: 'select',
          required: true,
          options: [
            { label: 'Sunday', value: 'sunday' },
            { label: 'Monday', value: 'monday' },
            { label: 'Tuesday', value: 'tuesday' },
            { label: 'Wednesday', value: 'wednesday' },
            { label: 'Thursday', value: 'thursday' },
            { label: 'Friday', value: 'friday' },
            { label: 'Saturday', value: 'saturday' },
          ],
        },
        {
          name: 'time',
          type: 'text',
          required: true,
          admin: {
            description: 'e.g. "07:30", "18:00"',
          },
        },
        {
          name: 'intentionType',
          type: 'select',
          required: true,
          defaultValue: 'general',
          options: [
            { label: 'For the Parish', value: 'parish' },
            { label: 'Repose of the Soul (+)', value: 'repose' },
            { label: 'Birthday Intention', value: 'birthday' },
            { label: 'Wedding Anniversary', value: 'anniversary' },
            { label: 'Special Intention', value: 'special' },
            { label: 'General Intention', value: 'general' },
            { label: 'Exposition', value: 'exposition' },
            { label: 'No Mass', value: 'no-mass' },
          ],
        },
        {
          name: 'names',
          type: 'text',
          admin: {
            description: 'Names associated with this intention, e.g. "Manuel Fernandes", "+Ivy Mary Ambrose"',
          },
        },
        {
          name: 'notes',
          type: 'text',
          admin: {
            description: 'Additional notes, e.g. "55th Wedding Anniversary", "+Fatima & Gabriel Caldeira"',
          },
        },
      ],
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
