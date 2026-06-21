import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'churchName',
      type: 'text',
      required: true,
      defaultValue: 'Catholic Church of the Beatitudes',
    },
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'Zwavelpoort, Pretoria',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      type: 'group',
      name: 'contact',
      fields: [
        { name: 'phone', type: 'text' },
        { name: 'email', type: 'email' },
        { name: 'address', type: 'textarea' },
        { name: 'googleMapsUrl', type: 'text' },
      ],
    },
    {
      type: 'group',
      name: 'social',
      fields: [
        {
          name: 'facebook',
          type: 'text',
          defaultValue: 'https://www.facebook.com/beatitudesZWP/',
        },
        {
          name: 'youtube',
          type: 'text',
          defaultValue: 'https://www.youtube.com/@catholicchurchofthebeatitu3407',
        },
        { name: 'instagram', type: 'text' },
      ],
    },
    {
      type: 'group',
      name: 'mailchimp',
      label: 'Newsletter Settings',
      fields: [
        {
          name: 'apiKey',
          type: 'text',
          admin: {
            description: 'Mailchimp API key (from Account > Extras > API keys)',
          },
        },
        {
          name: 'listId',
          type: 'text',
          defaultValue: '776104b739',
          admin: {
            description: 'Mailchimp audience/list ID',
          },
        },
      ],
    },
    {
      type: 'group',
      name: 'homePage',
      label: 'Home Page Settings',
      fields: [
        {
          name: 'heroImage',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'heroHeading',
          type: 'text',
          defaultValue: 'Welcome to the Catholic Church of the Beatitudes',
        },
        {
          name: 'heroSubheading',
          type: 'text',
          defaultValue: 'A welcoming community of faith in Zwavelpoort, Pretoria',
        },
        {
          name: 'welcomeMessage',
          type: 'richText',
        },
      ],
    },
  ],
}
