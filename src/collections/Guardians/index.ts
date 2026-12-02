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
    versions: false,
    fields: [
        {
            type: 'row',
            fields: [
                { name: 'name', type: 'text', admin: { width: '34%' } },
                {
                    name: 'cnic',
                    type: 'text',
                    admin: { width: '33%', description: 'Format: 42101-1234567-1' },
                    validate: (value: unknown) => {
                        return !value || /^\d{5}-\d{7}-\d$/.test(String(value)) || 'CNIC must look like 42101-1234567-1.'
                    },
                },
                { name: 'phone', type: 'text', admin: { width: '33%' } },
            ],
        },
        {
            type: 'row',
            fields: [
                { name: 'whatsapp', type: 'text', admin: { width: '34%', description: 'Leave empty if same as phone.' } },
                { name: 'email', type: 'email', admin: { width: '33%' } },
                { name: 'occupation', type: 'text', admin: { width: '33%' } },
            ],
        },
        { name: 'address', type: 'textarea' },
        {
            name: 'user',
            type: 'relationship',
            relationTo: 'users',
            admin: { position: 'sidebar', description: 'Login for the parent portal. Set when the parent is invited.' },
        },
    ],
}
