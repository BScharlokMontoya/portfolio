export const publicIdentity = {
  firstName: 'Brian',
  lastName: 'Scharlok',
} as const

export const publicName = publicIdentity.firstName + ' ' + publicIdentity.lastName
