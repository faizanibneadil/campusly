import type { CollectionConfig, Where } from 'payload'

export const Guardians: CollectionConfig = {
    slug: 'guardians',
    admin: { useAsTitle: 'name', group: 'Students', defaultColumns: ['name', 'phone', 'cnic'] },
    access: {
        read: ({ req }) => true,
        create: ({ req, data }) => true,
        update: ({ req }) => true,
        delete: ({ req }) => true,
    },
    indexes: [{ fields: ['campus', 'cnic'], unique: true }],
    fields: [
        {
            name: 'name',
            type: 'text',

        },
        {
            name: 'cnic',
            type: 'text',
            admin: { description: 'Format: 42101-1234567-1' },
            validate: (value: unknown) => {
                return !value || /^\d{5}-\d{7}-\d$/.test(String(value)) || 'CNIC must look like 42101-1234567-1.'
            },
        },
        { name: 'phone', type: 'text', },
        { name: 'whatsapp', type: 'text', admin: { description: 'Leave empty if same as phone.' } },
        { name: 'email', type: 'email' },
        { name: 'occupation', type: 'text' },
        { name: 'address', type: 'textarea' },
        {
            name: 'user',
            type: 'relationship',
            relationTo: 'users',
            admin: { description: 'Login for the parent portal. Set when the parent is invited.' },
        },
    ],
}