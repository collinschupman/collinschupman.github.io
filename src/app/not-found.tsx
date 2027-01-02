import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="portfolio-home portfolio-section px-6 text-center">
      <p className="mb-4 font-mono">404</p>
      <h1 className="section-heading text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-6">
        <Link className="underline underline-offset-4" href="/">Back to the homepage</Link>
      </p>
    </div>
  )
}
