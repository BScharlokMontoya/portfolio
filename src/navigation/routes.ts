export const siteRoot = import.meta.env.BASE_URL

export const projectCatalogPath = `${siteRoot}proyectos/`

export function projectPath(slug: string) {
  return `${projectCatalogPath}${slug}/`
}

export type PortfolioRoute =
  | { kind: 'home' }
  | { kind: 'catalog' }
  | { kind: 'project'; slug: string }

export function routeFromPath(pathname: string): PortfolioRoute {
  const rootWithoutSlash = siteRoot.replace(/\/+$/, '')
  const relativePath = pathname === rootWithoutSlash
    ? ''
    : pathname.startsWith(siteRoot)
    ? pathname.slice(siteRoot.length)
    : pathname.replace(/^\/+|\/+$/g, '')
  const parts = relativePath.replace(/\/+$/, '').split('/').filter(Boolean)

  if (!parts.length) return { kind: 'home' }
  if (parts.length === 1 && parts[0] === 'proyectos') return { kind: 'catalog' }
  if (parts.length === 2 && parts[0] === 'proyectos' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(parts[1])) {
    return { kind: 'project', slug: parts[1] }
  }
  return { kind: 'project', slug: parts.at(-1) ?? '' }
}

export function routeForLegacyHash(hash: string) {
  if (hash === '#/proyectos') return projectCatalogPath
  if (hash.startsWith('#/proyectos/')) return projectPath(hash.slice('#/proyectos/'.length).replace(/\/$/, ''))
  return siteRoot
}
