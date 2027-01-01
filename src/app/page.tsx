import type { Metadata } from 'next'
import Image from 'next/image'
import { ChevronDown, Download, FileText } from 'lucide-react'
import { hasResume, resumeUrl } from '@/data/resume'
import { recognition } from '@/data/recognition'
import CityBanner from '@/components/CityBanner'
import ContactLinks, { github, linkedIn } from '@/components/ContactLinks'
import { FeaturedProjects, ProjectArchive } from '@/components/ProjectsGrid'
import ActivitiesGrid from '@/components/ActivitiesGrid'
import MusicGrid from '@/components/MusicGrid'
import VideoPreview from '@/components/VideoPreview'

const site = 'https://collinschupman.com/'
const preview = {
  url: `${site}social-preview.jpg`,
  width: 1200,
  height: 630,
  alt: 'Collin Schupman - Video Games & Audio',
}

export const metadata: Metadata = {
  alternates: { canonical: site },
  openGraph: { type: 'website', url: site, siteName: 'Collin Schupman', images: [preview] },
  twitter: { card: 'summary_large_image', images: [preview] },
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Collin Schupman',
  url: site,
  image: `${site}profile-portrait.webp`,
  jobTitle: 'Software Engineer',
  worksFor: { '@type': 'Organization', name: 'Riot Games' },
  sameAs: [linkedIn, github],
}

type PressItem = {
  title: string
  year?: string
  source: string
  href: string
  youtubeId?: string
  featured?: boolean
}

const pressItems: PressItem[] = [
  {
    title: 'Modern Warfare 4 on Switch 2: Sound and immersion',
    year: '2026',
    source: 'Nintendojo · Game review',
    href: 'https://www.nintendojo.com/reviews/review-call-of-duty-modern-warfare-4-switch-2',
  },
  {
    title: 'Inside the Modern Warfare 4 port for Nintendo Switch 2',
    year: '2026',
    source: 'Digital Foundry · Technical analysis',
    featured: true,
    youtubeId: 'RhFZa5rnOII',
    href: 'https://www.digitalfoundry.net/reviews/call-of-duty-modern-warfare-4-works-on-switch-2-despite-a-30fps-campaign-but-poor-input-lag-needs-addressing',
  },
  {
    title: 'Call of Duty: Modern Warfare 4 on Nintendo Switch 2',
    year: '2026',
    source: 'Nintendo Life · Game review',
    featured: true,
    href: recognition.modernWarfare4.href,
  },
  {
    title: 'Modern Warfare 4: Sound design and proximity chat',
    year: '2026',
    source: 'YouTube · Gameplay video',
    href: 'https://www.youtube.com/watch?v=KOjUDyuSC70',
    youtubeId: 'KOjUDyuSC70',
  },
  {
    title: 'Black Ops 6 nominated for Best Accessible Audio Design at the 2026 G.A.N.G. Awards',
    year: '2025',
    source: 'Variety · Awards coverage',
    featured: true,
    href: recognition.blackOps6.href,
  },
  {
    title: 'Call of Duty: Black Ops 7',
    year: '2025',
    source: 'GameSpew · Game review',
    href: 'https://www.gamespew.com/2025/11/call-of-duty-black-ops-7-review/',
  },
  {
    title: 'No Exits on formative concerts and software development',
    year: '2025',
    source: 'Utopian Voids · Band interview',
    featured: true,
    href: 'https://www.youtube.com/watch?v=MsZJh6zskmk',
    youtubeId: 'MsZJh6zskmk',
  },
  {
    title: 'The dynamic soundscape of Call of Duty: Black Ops 6',
    year: '2024',
    source: 'Call of Duty · Technical feature',
    href: 'https://www.callofduty.com/blog/2024/10/call-of-duty-black-ops-6-dynamic-soundscape-audio-intel',
  },
  {
    title: 'No Exits: Modernized',
    year: '2021',
    source: 'Destroy//Exist · Single review',
    href: recognition.modernized.href,
  },
  {
    title: 'Output Thermal: Creative distortion effects',
    year: '2020',
    source: 'MusicRadar · Plugin review',
    href: recognition.thermal.href,
  },
  {
    title: 'Lightweave: Silver Prize in Responsive Design',
    year: '2020',
    source: 'Design Educates Awards · Team recognition',
    featured: true,
    href: recognition.lightweave.href,
  },
  {
    title: 'No Exits: Noticed',
    year: '2020',
    source: 'WhiteLight//WhiteHeat · Weekly post-punk picks',
    href: recognition.noExitsEP.href,
  },
  {
    title: 'Meet No Exits in Chinatown',
    year: '2019',
    source: 'VoyageLA · Band interview',
    href: 'https://voyagela.com/interview/meet-no-exits-chinatown/',
  },
  {
    title: 'No Exits: Shapes',
    year: '2019',
    source: 'Records I Like · Post-punk roundup',
    href: recognition.shapes.href,
  },
  {
    title: 'Output Portal: Granular effects and sound design',
    year: '2019',
    source: 'MusicRadar · Plugin review',
    featured: true,
    href: recognition.portal.href,
  },
  {
    title: 'Lightweave and the art of lighting Washington’s underpasses',
    year: '2019',
    source: 'The Washington Post · Public art feature',
    featured: true,
    href: 'https://www.washingtonpost.com/realestate/art-installations-bring-light-and-beauty-where-we-need-it-most/2019/05/02/a8ae0a0c-6c31-11e9-8f44-e8d8bb1df986_story.html',
  },
  {
    title: 'Lightweave: Landscape Architecture winner for installations and structures',
    year: '2019',
    source: 'Architecture MasterPrize · Team recognition',
    href: 'https://architectureprize.com/winners/winner.php?id=3720',
  },
  {
    title: 'Output Arcade: A new approach to loop manipulation',
    year: '2018',
    source: 'Sound On Sound · Instrument review',
    featured: true,
    href: recognition.arcade.href,
  },
  {
    title: 'Output Movement: Rhythmic modulation and effects',
    year: '2016',
    source: 'MusicRadar · Plugin review',
    href: 'https://www.musicradar.com/reviews/tech/output-movement-641014',
  },
  {
    title: 'Light art in San Francisco and the Bay Bridge lights',
    year: '2016',
    source: 'Engadget · Public art feature',
    href: 'https://www.engadget.com/2016-07-25-san-francisco-light-art-bay-bridge-lights.html',
  },
  {
    title: 'Data Lantern: Market Street Prototyping Festival finalist',
    year: '2015',
    source: 'Next City · Public art feature',
    href: recognition.dataLantern.href,
  },
  {
    title: 'Murmur Wall: Americans for the Arts’ Top 50 Public Artworks',
    source: 'FUTUREFORMS · Project recognition',
    href: recognition.murmurWall.href,
  },
]

function renderPressItem(item: PressItem) {
  return (
    <li key={item.href}>
      <div>
        <span>
          {item.source}{item.year && <> · <time dateTime={item.year}>{item.year}</time></>}
        </span>
        <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}</a>
      </div>
      {item.youtubeId && <VideoPreview youtubeId={item.youtubeId} title={item.title} />}
    </li>
  )
}

export default function Home() {
  return (
    <div className="portfolio-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      {/* Hero Section */}
      <section className="hero-section">
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <header className="intro-title">
            <h1>Collin Schupman</h1>
            <p>Video Games &amp; Audio</p>
          </header>
          <div className="hero-grid">
            <div className="profile-container">
              <div className="relative overflow-hidden flex-shrink-0 profile-image">
                <Image
                  src="/profile-portrait.webp"
                  alt="Collin Schupman"
                  width={900}
                  height={900}
                  preload
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="intro-copy">
              <p>I’m a game developer with a background in engineering and audio.</p>
              <p>
                I’ve helped build interactive public art at <a href="https://futurecitieslab.com/" target="_blank" rel="noopener noreferrer">Future Cities Lab</a>, software instruments, effects, and DAWs at <a href="https://output.com/" target="_blank" rel="noopener noreferrer">Output</a>, and audio technology for Call of Duty at <a href="https://www.highmoon.com/" target="_blank" rel="noopener noreferrer">High Moon Studios</a>. Today, I work across disciplines on an unannounced game at <a href="https://www.riotgames.com/" target="_blank" rel="noopener noreferrer">Riot Games</a>.
              </p>
              <ContactLinks />
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="portfolio-section panel">
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Work</h2>
          <FeaturedProjects />
          <ProjectArchive />
        </div>
      </section>

      {hasResume() && (
        <section id="resume" className="portfolio-section panel">
          <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Résumé</h2>
          <div className="contact-links mt-6 justify-center">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
              <FileText size={20} aria-hidden /> View résumé (PDF)
            </a>
            <a href={resumeUrl} download="Collin-Schupman-Resume.pdf">
              <Download size={20} aria-hidden /> Download PDF
            </a>
          </div>
        </section>
      )}

      {/* Activities Section */}
      <section id="activities" className="portfolio-section">
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Speaking, writing, and mentorship</h2>
          <ActivitiesGrid />
        </div>
      </section>

      {/* Music Section */}
      <section id="music" className="portfolio-section panel">
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Music</h2>
          <MusicGrid />
        </div>
      </section>

      {/* Press Section */}
      <section id="press" className="portfolio-section">
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Selected press &amp; recognition</h2>
          <ul className="press-group">{pressItems.filter(item => item.featured).map(renderPressItem)}</ul>
          <details>
            <summary className="archive-toggle">
              <span>Show more coverage</span>
              <span>Hide additional coverage</span>
              <ChevronDown size={18} aria-hidden />
            </summary>
            <ul className="press-group">{pressItems.filter(item => !item.featured).map(renderPressItem)}</ul>
          </details>
        </div>
      </section>

      <section id="wip" className="portfolio-section panel">
        <h2 className="section-heading text-3xl font-bold text-center tracking-tight">After hours</h2>
        <p className="mt-6 mb-10 text-center">A glimpse of a personal game in progress.</p>
        <CityBanner name="ride-blue" />
      </section>
    </div>
  )
}
