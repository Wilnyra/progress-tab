import type { APIRoute } from 'astro'

export const GET: APIRoute = ({ site }) => {
  const pages = import.meta.glob('./**/*.astro')
  const urls = Object.keys(pages).sort().map((file) => {
    const path = file.slice(1).replace(/\.astro$/, '').replace(/\/index$/, '')
    return `  <url><loc>${new URL(path + '/', site).href}</loc></url>`
  })
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
