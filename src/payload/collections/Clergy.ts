import type { CollectionConfig } from 'payload'

export const Clergy: CollectionConfig = {
  slug: 'clergy',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'title', 'role'],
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
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'e.g. "Fr.", "Deacon", "Sr."',
      },
    },
    {
      name: 'role',
      type: 'text',
      required: true,
      admin: {
        description: 'e.g. "Parish Priest", "Assistant Priest", "Deacon"',
      },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'bio',
      type: 'richText',
    },
    {
      name: 'email',
      type: 'email',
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
