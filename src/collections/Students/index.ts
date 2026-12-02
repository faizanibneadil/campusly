import type { CollectionBeforeChangeHook, CollectionBeforeValidateHook, CollectionConfig, Where } from 'payload'


export const Students: CollectionConfig = {
    slug: 'students',
    admin: {
        useAsTitle: 'name',
        group: 'Students',
        defaultColumns: ['admissionNumber', 'name', 'fatherName', 'status'],
        listSearchableFields: ['name', 'fatherName', 'admissionNumber', 'bForm'],
    },
    access: {
        read: ({ req }) => true,
        create: ({ req, data }) => true,
        update: ({ req }) => true,
        delete: ({ req }) => true,
    },
    fields: [
        {
            type: 'tabs',
            tabs: [
                {
                    label: 'Profile',
                    fields: [
                        {
                            type: 'row',
                            fields: [
                                { name: 'name', type: 'text', admin: { width: '50%' } },
                                { name: 'fatherName', type: 'text', admin: { width: '50%' } },
                            ],
                        },
                        {
                            type: 'row',
                            fields: [
                                {
                                    name: 'gender',
                                    type: 'select',

                                    options: [
                                        { label: 'Male', value: 'male' },
                                        { label: 'Female', value: 'female' },
                                    ],
                                    admin: { width: '33%' },
                                },
                                {
                                    name: 'dateOfBirth',
                                    type: 'date',

                                    admin: { width: '33%', date: { pickerAppearance: 'dayOnly' } },
                                    validate: (value: unknown) => {
                                        return !value || new Date(String(value)) <= new Date() || 'Date of birth cannot be in the future.'
                                    },
                                },
                                {
                                    name: 'bForm',
                                    label: 'B-Form / CRC number',
                                    type: 'text',
                                    admin: { width: '34%', description: '12345-1234567-1' },
                                    validate: (value: unknown) => {
                                        return !value || 'B-Form must have 13 digits: 12345-1234567-1.'
                                    },
                                },
                            ],
                        },
                        { name: 'photo', type: 'upload', relationTo: 'media' },
                    ],
                },
                {
                    label: 'Family',
                    fields: [
                        {
                            name: 'guardians',
                            type: 'array',

                            minRows: 1,
                            admin: { description: 'The primary guardian receives challans, alerts and portal access.' },
                            fields: [
                                {
                                    type: 'row',
                                    fields: [
                                        { name: 'guardian', type: 'relationship', relationTo: 'guardians', admin: { width: '50%' } },
                                        {
                                            name: 'relation',
                                            type: 'select',

                                            defaultValue: 'father',
                                            options: [
                                                { label: 'Father', value: 'father' },
                                                { label: 'Mother', value: 'mother' },
                                                { label: 'Brother', value: 'brother' },
                                                { label: 'Sister', value: 'sister' },
                                                { label: 'Uncle', value: 'uncle' },
                                                { label: 'Aunt', value: 'aunt' },
                                                { label: 'Grandparent', value: 'grandparent' },
                                                { label: 'Other', value: 'other' },
                                            ],
                                            admin: { width: '30%' },
                                        },
                                        { name: 'isPrimary', type: 'checkbox', label: 'Primary', admin: { width: '20%' } },
                                    ],
                                },
                            ],
                        },
                        { name: 'address', type: 'textarea', admin: { description: "Only if different from the primary guardian's." } },
                        {
                            name: 'emergencyContact',
                            type: 'group',
                            fields: [
                                {
                                    type: 'row',
                                    fields: [
                                        { name: 'name', type: 'text', admin: { width: '40%' } },
                                        { name: 'phone', type: 'text', admin: { width: '30%' } },
                                        { name: 'relation', type: 'text', admin: { width: '30%' } },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    label: 'Admission',
                    fields: [
                        {
                            type: 'row',
                            fields: [
                                {
                                    name: 'admissionDate',
                                    type: 'date',
                                    defaultValue: () => new Date().toISOString(),
                                    admin: { width: '50%', date: { pickerAppearance: 'dayOnly' } },
                                },
                                { name: 'previousSchool', type: 'text', admin: { width: '50%' } },
                            ],
                        },
                        {
                            type: 'row',
                            fields: [
                                { name: 'previousClass', type: 'text', admin: { width: '50%' } },
                                { name: 'leavingCertificateReceived', type: 'checkbox', admin: { width: '50%' } },
                            ],
                        },
                        {
                            name: 'documents',
                            type: 'array',
                            admin: { description: 'B-Form copy, previous result, leaving certificate, photos.' },
                            fields: [
                                {
                                    type: 'row',
                                    fields: [
                                        { name: 'title', type: 'text', admin: { width: '50%' } },
                                        { name: 'file', type: 'upload', relationTo: 'media', admin: { width: '50%' } },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    label: 'Notes',
                    fields: [{ name: 'notes', type: 'textarea', admin: { description: 'Internal notes. Not shown to parents.' } }],
                },
            ],
        },
        // Add once the enrollments collection exists, to see class history on the student page:
        // { name: 'enrollments', type: 'join', collection: 'enrollments', on: 'student' },
    ],
}