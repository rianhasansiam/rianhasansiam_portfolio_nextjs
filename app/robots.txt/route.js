export async function GET() {
  const robots = `User-agent: *
Allow: /

Disallow: /api/

Sitemap: https://rianhasansiam.dev/sitemap.xml
Host: https://rianhasansiam.dev`

  return new Response(robots, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  })
}
