import Link from 'next/link'

export const metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist. Return to the portfolio of Rian Hasan Siam, Full Stack Developer.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
}

export default function NotFound() {
  return (
    <main
      role="main"
      className="min-h-screen flex items-center justify-center bg-[#050510] px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center max-w-xl">
        <p className="text-[11px] uppercase tracking-[0.3em] text-purple-400/60 mb-4 font-medium">
          Error 404
        </p>
        <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-none tracking-tight">
          <span className="gradient-text">404</span>
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-white/90 mb-4">
          This page could not be found
        </h2>
        <p className="text-base text-white/40 mb-10 leading-relaxed">
          The link may be broken or the page may have been removed. Let&apos;s get
          you back to the homepage.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/#projects" className="btn-secondary">
            View Projects
          </Link>
        </div>
      </div>
    </main>
  )
}
