// Project rule: never use `required: true`. Enforce mandatory values with `validate` instead,
// and add " *" to the field label so the admin UI still shows it is mandatory.
export const requiredValue = (message: string) => (value: unknown) =>
  value === undefined || value === null || value === '' ||
  (Array.isArray(value) && value.length === 0)
    ? message
    : true
