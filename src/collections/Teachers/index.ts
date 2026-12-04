import type { CollectionConfig } from 'payload'

import { requiredValue } from '../../fields/validators'

export const Teachers: CollectionConfig = {
    slug: 'teachers',
    admin: {
        useAsTitle: 'name',
        group: 'Staff',
        defaultColumns: ['employeeNumber', 'name', 'designation', 'phone', 'status'],
        listSearchableFields: ['name', 'employeeNumber', 'cnic', 'phone'],
    },
    // TODO: tighten before launch.
    // The multi-tenant plugin still limits every query to the user's campuses.
    access: {
        read: () => true,
        create: () => true,
        update: () => true,
        delete: () => true,
    },
    indexes: [
        { fields: ['campus', 'employeeNumber'], unique: true },
        { fields: ['campus', 'cnic'], unique: true },
    ],
    versions: false,
    fields: [
        { name: 'photo', type: 'upload', relationTo: 'media', admin: { position: 'sidebar' } },
        {
            name: 'user',
            type: 'relationship',
            relationTo: 'users',
            admin: { position: 'sidebar', description: 'Optional login account for this teacher.' },
        },
        {
            type: 'tabs',
            tabs: [
                {
                    label: 'Profile',
                    fields: [
                        {
                            type: 'row',
                            fields: [
                                {
                                    name: 'name',
                                    label: 'Name *',
                                    type: 'text',
                                    validate: requiredValue('Name is required.'),
                                    admin: { width: '50%' },
                                },
                                { name: 'fatherOrHusbandName', label: 'Father / Husband name', type: 'text', admin: { width: '50%' } },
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
                                },
                                {
                                    name: 'cnic',
                                    label: 'CNIC',
                                    type: 'text',
                                    admin: { width: '34%', description: '12345-1234567-1' },
                                },
                            ],
                        },
                    ],
                },
                {
                    label: 'Contact',
                    fields: [
                        {
                            type: 'row',
                            fields: [
                                {
                                    name: 'phone',
                                    label: 'Phone *',
                                    type: 'text',
                                    validate: requiredValue('Phone is required.'),
                                    admin: { width: '34%' },
                                },
                                { name: 'whatsapp', type: 'text', admin: { width: '33%', description: 'Leave empty if same as phone.' } },
                                { name: 'email', type: 'email', admin: { width: '33%' } },
                            ],
                        },
                        { name: 'address', type: 'textarea' },
                    ],
                },
                {
                    label: 'Employment',
                    fields: [
                        {
                            type: 'row',
                            fields: [
                                { name: 'employeeNumber', type: 'text', admin: { width: '50%', description: 'Unique within the campus.' } },
                                {
                                    name: 'designation',
                                    type: 'select',
                                    options: [
                                        { label: 'Teacher', value: 'teacher' },
                                        { label: 'Senior Teacher', value: 'senior-teacher' },
                                        { label: 'Coordinator', value: 'coordinator' },
                                        { label: 'Vice Principal', value: 'vice-principal' },
                                        { label: 'Principal', value: 'principal' },
                                        { label: 'Other', value: 'other' },
                                    ],
                                    admin: { width: '50%' },
                                },
                            ],
                        },
                        {
                            type: 'row',
                            fields: [
                                {
                                    name: 'employmentType',
                                    type: 'select',
                                    options: [
                                        { label: 'Permanent', value: 'permanent' },
                                        { label: 'Contract', value: 'contract' },
                                        { label: 'Visiting', value: 'visiting' },
                                    ],
                                    admin: { width: '33%' },
                                },
                                {
                                    name: 'joiningDate',
                                    type: 'date',
                                    admin: { width: '33%', date: { pickerAppearance: 'dayOnly' } },
                                },
                                {
                                    name: 'status',
                                    type: 'select',
                                    defaultValue: 'active',
                                    options: [
                                        { label: 'Active', value: 'active' },
                                        { label: 'On leave', value: 'on-leave' },
                                        { label: 'Resigned', value: 'resigned' },
                                    ],
                                    admin: { width: '34%' },
                                },
                            ],
                        },
                    ],
                },
                {
                    label: 'Qualification',
                    fields: [
                        {
                            type: 'row',
                            fields: [
                                { name: 'highestQualification', type: 'text', admin: { width: '50%', description: 'e.g. M.A. English, B.Ed' } },
                                { name: 'experienceYears', label: 'Experience (years)', type: 'number', admin: { width: '50%' } },
                            ],
                        },
                        { name: 'subjects', type: 'text', hasMany: true, admin: { description: 'Subjects this teacher can teach.' } },
                    ],
                },
                {
                    label: 'Payroll',
                    fields: [
                        { name: 'basicSalary', label: 'Basic salary (PKR)', type: 'number', admin: { width: '50%' } },
                        {
                            type: 'row',
                            fields: [
                                { name: 'bankName', type: 'text', admin: { width: '34%' } },
                                { name: 'accountTitle', type: 'text', admin: { width: '33%' } },
                                { name: 'accountNumber', type: 'text', admin: { width: '33%', description: 'Account number or IBAN' } },
                            ],
                        },
                    ],
                },
                {
                    label: 'Notes',
                    fields: [{ name: 'notes', type: 'textarea', admin: { description: 'Internal notes.' } }],
                },
            ],
        },
    ],
}
