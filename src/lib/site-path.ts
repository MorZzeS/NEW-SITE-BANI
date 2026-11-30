

// Test is served from GitHub Pages' project path. Production stays at the
// banger.su origin root and must be built with SITE_MODE=production (default).
export const basePath = process.env.NEXT_PUBLIC_SITE_MODE === 'test' ? '/NEW-SITE-BANI' : ''

export function withBasePath(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  if (path === basePath || path.startsWith(`${basePath}/`)) return path
  return `${basePath}${path}`
}

// Article HTML comes from our local catalog data, not from user input.
export function articleHtmlWithBasePath(html: string, homeSlugs: string[]): string {
  return html.replace(/\b(href|src)=(['"])([^'"]+)\2/g, (_, attr, quote, url: string) => {
    const home = homeSlugs.find((slug) => url === `/banya/${slug}`)
    const path = home ? `/dom/${home}` : url.replace(/^(\/poleznoe\/[^/?#]+)\/(?=[?#]|$)/, '$1')
    return `${attr}=${quote}${withBasePath(path)}${quote}`
  })
}
