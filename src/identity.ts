export const publicIdentity = {
  firstName: 'Brahyam',
  lastName: 'Scharlok',
} as const

export const publicName = publicIdentity.firstName + ' ' + publicIdentity.lastName
