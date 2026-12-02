import type { CollectionBeforeChangeHook, CollectionBeforeValidateHook, CollectionConfig } from 'payload'

export const Sections: CollectionConfig = {
    slug: 'sections',
    admin: {
        useAsTitle: 'displayName',
        group: 'Academics',
        defaultColumns: ['displayName', 'shift', 'capacity', 'isActive'],
        listSearchableFields: ['displayName', 'name'],
    },
    versions: false,
    access: {
        read: () => true,
        create: () => true,
        update: () => true,
        delete: () => true,
    },
    fields: [
        {
            name: 'class',
            type: 'relationship',
            relationTo: 'classes',
            index: true,
        },
        {
            name: 'name',
            type: 'text',
            admin: { width: '50%', description: 'e.g. A, B, Blue' },
        },
        {
            type: 'row',
            fields: [
                {
                    name: 'shift',
                    type: 'select',
                    defaultValue: 'morning',
                    options: [
                        { label: 'Morning', value: 'morning' },
                        { label: 'Evening', value: 'evening' },
                    ],
                    admin: { width: '25%' },
                },
                {
                    name: 'capacity',
                    type: 'number',
                    min: 1,
                    admin: { width: '25%', description: 'Maximum students. Leave empty for no limit.' },
                },
                { name: 'room', type: 'text', admin: { width: '25%', description: 'e.g. Room 12' } },
                { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { width: '25%' } },
            ],
        },
        // Add once the staff collection exists:
        // { name: 'classTeacher', type: 'relationship', relationTo: 'staff' },
        {
            name: 'displayName',
            type: 'text',
            index: true,
            admin: { readOnly: true, position: 'sidebar', description: 'Set automatically, e.g. Class 5 - A' },
        },
    ],
}