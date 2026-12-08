import { defineField, defineType } from 'sanity'

export const contactMessage = defineType({
  name: 'contactMessage',
  title: 'Contact Message',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'subject', type: 'string' }),
    defineField({ name: 'message', type: 'text', rows: 5 }),
    defineField({ name: 'submittedAt', type: 'datetime' }),
  ],
  preview: { select: { title: 'name', subtitle: 'email' } },
})