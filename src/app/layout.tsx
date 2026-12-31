import type { Metadata } from 'next'
import './globals.css'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'
import ThemePreview from '@/components/ThemePreview'
import { blogPosts } from '@/data/blogPosts'

const title = 'Collin Schupman - Multidisciplinary Engineer'
const description = 'Collin Schupman is a software engineer at Riot Games. His work spans games, real-time systems, audio software, and interactive installations.'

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
      <body className="flex flex-col min-h-screen">
        <a className="skip-link" href="#main">Skip to content</a>
        <Navigation showBlog={blogPosts.length > 0} />
        <main id="main" tabIndex={-1} className="flex-grow">
          {children}
        </main>
        <Footer />
        {process.env.NODE_ENV === 'development' && <ThemePreview />}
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
