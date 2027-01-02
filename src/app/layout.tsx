import type { Metadata } from 'next'
import './globals.css'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'
import { blogPosts } from '@/data/blogPosts'
import { hasResume, resumeUrl } from '@/data/resume'

const title = 'Collin Schupman - Video Games & Audio'
const description = 'Collin Schupman builds games and real-time audio systems. Explore his work on Call of Duty, Ear Tuner, Output Arcade, and interactive public art.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/LibreFranklin-Variable-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/IBMPlexMono-Regular-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/print-grain.webp" as="image" />
      </head>
      {/* Extensions such as Grammarly add attributes to body before hydration */}
      <body className="flex flex-col min-h-screen" suppressHydrationWarning>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navigation showBlog={blogPosts.length > 0} resumeUrl={hasResume() ? resumeUrl : undefined} />
        <main id="main" tabIndex={-1} className="flex-grow">
          {children}
        </main>
        <Footer />
        {process.env.NODE_ENV === 'production' && (
          <script
            type="module"
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token":"9f8f85997b9f492196b8efec443ab945"}'
          />
        )}
      </body>
    </html>
  )
}
