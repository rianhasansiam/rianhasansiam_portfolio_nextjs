import './globals.css'
import { Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { CustomToastProvider } from '../components/CustomToast'
import { projects } from '../data/projects'

const siteUrl = 'https://rianhasansiam.dev'
const siteName = 'Rian Hasan Siam Portfolio'
const pageTitle = 'Rian Hasan Siam - Full Stack Developer | React & Next.js Expert'
const pageDescription = 'Full Stack Developer from Dhaka, Bangladesh specializing in React, Next.js, Node.js, scalable web apps, and production-ready digital products.'
const socialProfiles = [
  'https://github.com/rianhasansiam',
  'https://www.linkedin.com/in/rian-hasan-siam/',
  'https://www.facebook.com/rianhasan1971',
  'https://www.instagram.com/rian_hasan_siam/',
  'https://t.me/rianhasansiam',
]

const personId = `${siteUrl}/#person`
const websiteId = `${siteUrl}/#website`
const webpageId = `${siteUrl}/#webpage`

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#050510' },
    { media: '(prefers-color-scheme: dark)', color: '#050510' },
  ],
  colorScheme: 'dark',
}

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: pageTitle,
    template: `%s | Rian Hasan Siam - Full Stack Developer`,
  },
  description: pageDescription,
  keywords: [
    'Full Stack Developer',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'Software Engineer',
    'JavaScript Developer',
    'TypeScript Developer',
    'MERN Stack Developer',
    'Web Developer Dhaka',
    'Rian Hasan Siam',
  ],
  authors: [{ name: 'Rian Hasan Siam', url: siteUrl }],
  creator: 'Rian Hasan Siam',
  publisher: 'Rian Hasan Siam',
  category: 'technology',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [{ rel: 'mask-icon', url: '/favicon.ico', color: '#111827' }],
  },
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/',
    siteName,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Rian Hasan Siam portfolio preview',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    creator: '@rianhasansiam',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: siteName,
  },
  referrer: 'origin-when-cross-origin',
  // Search engine ownership verification.
  // Replace the placeholder values after registering each property.
  verification: {
    google: 'o0ITg_Kp3lyt5HgEM9kQ9v4p7gqHEDNZirD-a6fcsq8',
    other: {
      'msvalidate.01': 'DC6AA23B8D69BEC4C9E3E1151878F273',
    },
  },
}

const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': personId,
  name: 'Rian Hasan Siam',
  url: siteUrl,
  image: `${siteUrl}/rianface.jpg`,
  jobTitle: 'Full Stack Developer',
  description: pageDescription,
  sameAs: socialProfiles,
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Daffodil International University',
    url: 'https://daffodilvarsity.edu.bd/',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'BD',
  },
  knowsAbout: [
    'React',
    'Next.js',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'PostgreSQL',
    'Tailwind CSS',
    'Web application architecture',
  ],
}

const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': websiteId,
  url: siteUrl,
  name: siteName,
  description: pageDescription,
  publisher: {
    '@id': personId,
  },
  inLanguage: 'en',
}

const webpageStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': webpageId,
  url: siteUrl,
  name: pageTitle,
  description: pageDescription,
  isPartOf: {
    '@id': websiteId,
  },
  about: {
    '@id': personId,
  },
  inLanguage: 'en',
}

const projectsStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${siteUrl}/#projects`,
  name: 'Portfolio Projects by Rian Hasan Siam',
  itemListElement: projects.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'CreativeWork',
      name: project.title,
      headline: project.title,
      description: project.longDescription || project.description,
      url: project.liveUrl,
      image: `${siteUrl}${project.image}`,
      keywords: project.technologies.join(', '),
      genre: project.tag,
      ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
      creator: { '@id': personId },
      author: { '@id': personId },
      inLanguage: 'en',
    },
  })),
}

const breadcrumbStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'About', item: `${siteUrl}/#about` },
    { '@type': 'ListItem', position: 3, name: 'Skills', item: `${siteUrl}/#skills` },
    { '@type': 'ListItem', position: 4, name: 'Projects', item: `${siteUrl}/#projects` },
    { '@type': 'ListItem', position: 5, name: 'Education', item: `${siteUrl}/#education` },
    { '@type': 'ListItem', position: 6, name: 'Contact', item: `${siteUrl}/#contact` },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
        />
      </head>
      <body className={spaceGrotesk.className}>
        <CustomToastProvider>
          {children}
        </CustomToastProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
