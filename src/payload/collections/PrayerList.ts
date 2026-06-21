import type { CollectionConfig } from 'payload'

export const PrayerList: CollectionConfig = {
  slug: 'prayer-list',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'active'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'sick',
      options: [
        { label: 'Sick', value: 'sick' },
        { label: 'Housebound', value: 'housebound' },
        { label: 'Deceased', value: 'deceased' },
        { label: 'Caregivers', value: 'caregivers' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Uncheck to remove from the displayed prayer list without deleting',
      },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
