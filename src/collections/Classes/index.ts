import type { CollectionAfterChangeHook, CollectionBeforeValidateHook, CollectionConfig } from 'payload'

export const Classes: CollectionConfig = {
    slug: 'classes',
    admin: {
        useAsTitle: 'name',
        group: 'Academics',
        defaultColumns: ['name', 'level', 'order', 'isActive'],
    },
    defaultSort: 'order',
    versions: false,
    // TODO: tighten before launch (owner/admin create-update, staff read, no delete).
    // The multi-tenant plugin still limits every query to the user's campuses.
    access: {
        read: () => true,
        create: () => true,
        update: () => true,
        delete: () => true,
    },
    fields: [
        {
            type: 'row',
            fields: [
                {
                    name: 'name',
                    type: 'text',

                    admin: { width: '40%', description: 'e.g. Class 5, Nursery, O-Level 1' },
                },
                {
                    name: 'shortName',
                    type: 'text',
                    admin: { width: '20%', description: 'Printed on challans and cards, e.g. 5, NUR, OL1' },
                },
                {
                    name: 'order',
                    type: 'number',

                    min: 0,
                    admin: { width: '20%', description: 'Sort order and promotion sequence. Playgroup = 1, Nursery = 2 ...' },
                },
                {
                    name: 'isActive',
                    type: 'checkbox',
                    defaultValue: true,
                    admin: { width: '20%', description: 'Inactive classes are hidden from admissions and fee runs.' },
                },
            ],
        },
        {
            type: 'row',
            fields: [
                {
                    name: 'level',
                    type: 'select',

                    options: [
                        { label: 'Pre-primary', value: 'pre-primary' },
                        { label: 'Primary (1-5)', value: 'primary' },
                        { label: 'Middle (6-8)', value: 'middle' },
                        { label: 'Secondary / Matric (9-10)', value: 'secondary' },
                        { label: 'Higher secondary / Intermediate (11-12)', value: 'higher-secondary' },
                        { label: 'O-Level', value: 'o-level' },
                        { label: 'A-Level', value: 'a-level' },
                    ],
                    admin: { width: '50%' },
                },
                {
                    name: 'nextClass',
                    type: 'relationship',
                    relationTo: 'classes',
                    admin: {
                        width: '50%',
                        description: 'Where students go on promotion. Leave empty for the final class (they graduate).',
                    },
                    filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
                },
            ],
        },
        {
            name: 'sections',
            type: 'join',
            collection: 'sections',
            on: 'class',
            admin: { defaultColumns: ['name', 'shift', 'capacity', 'isActive'] },
        },
    ],
}