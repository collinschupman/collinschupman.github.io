import type { Metadata } from 'next'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { recognition } from '@/data/recognition'
import CityBanner from '@/components/CityBanner'
import ContactLinks, { email, github, linkedIn } from '@/components/ContactLinks'
import { FeaturedProjects, ProjectArchive } from '@/components/ProjectsGrid'
import ActivitiesGrid from '@/components/ActivitiesGrid'
import MusicGrid from '@/components/MusicGrid'
import VideoPreview from '@/components/VideoPreview'

const site = 'https://collinschupman.github.io/'
const preview = {
  url: `${site}social-preview.jpg`,
  width: 1200,
  height: 630,
  alt: 'Collin Schupman - Multidisciplinary Engineer',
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
    title: 'July’s Movers and Shakers: Joining Riot Games',
    year: '2026',
    source: 'PocketGamer.biz · Industry news',
    featured: true,
    href: 'https://www.pocketgamer.biz/july-2026s-movers-and-shakers/',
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
    title: 'Meet the Teenage Girls Changing Creative Engineering',
    year: '2016',
    source: 'Gray Area · Education feature',
    featured: true,
    href: 'https://grayareaorg.medium.com/meet-the-teenage-girls-changing-creative-engineering-5e81e68ab2ed',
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
      <section className="hero-section mx-auto px-6" style={{ maxWidth: '1280px' }}>
        <div className="hero-grid">
          <div className="profile-container">
            <div 
              className="relative overflow-hidden flex-shrink-0 profile-image" 
              style={{ borderRadius: '12px', boxShadow: '0 18px 45px rgba(22, 22, 22, 0.16)' }}
            >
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
          <div className="hero-copy">
            <p className="hero-eyebrow">Collin Schupman</p>
            <h1>Multidisciplinary Engineer</h1>
            <p className="hero-credentials">
              Software engineer at Riot Games. Previously at High Moon Studios, Output, and Future Cities Lab.
            </p>
            <p className="hero-lede">
              I build games, creative tools, and interactive experiences. I’m happiest when I have the freedom to explore ideas, take ownership of interesting problems, and collaborate with others to make things people genuinely love.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="hero-primary-link">Explore work</a>
              <a href={email} className="hero-secondary-link">Get in touch</a>
            </div>
            <div className="hero-connect">
              <span>Connect</span>
              <ContactLinks />
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="portfolio-section bg-white">
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Featured work</h2>
          <FeaturedProjects />
        </div>
      </section>

      <CityBanner />

      <section id="about" className="about-section">
        <div className="about-grid">
          <h2 className="page-heading">About me</h2>
          <div className="about-copy">
            <p className="about-lead">
              At <a href="https://www.riotgames.com/" target="_blank" rel="noopener noreferrer">Riot Games</a>, I work across disciplines on an unannounced game.
            </p>
            <p>
              I’ve always been drawn to the intersection of creativity and technology, both as an engineer and as an artist. I love the moment someone realizes they can shape what happens next, whether they’re making a song or discovering that the lights above them respond to sound.
            </p>
            <p>
              I started in game audio at Gas Powered Games, then built iOS apps at <a href="https://www.yeti.co/" target="_blank" rel="noopener noreferrer">Yeti</a> and programmed public art at <a href="https://futurecitieslab.com/" target="_blank" rel="noopener noreferrer">Future Cities Lab</a>. At <a href="https://output.com/" target="_blank" rel="noopener noreferrer">Output</a>, our team rethought how we built plugin interfaces and delivered sounds to musicians. We paired a web interface with a native audio engine and brought new sounds straight into Arcade every month.
            </p>
            <p>
              At <a href="https://www.highmoon.com/" target="_blank" rel="noopener noreferrer">High Moon Studios</a>, I returned to games to build audio technology for Call of Duty. I’ve built open-source tools like Ear Tuner on my own, worked on small startup teams, and shipped AAA games with large teams.
            </p>
            <p>
              I earned a bachelor’s degree in <a href="https://dxarts.washington.edu/" target="_blank" rel="noopener noreferrer">Digital Arts and Experimental Media</a> from the University of Washington, with a focus on digital sound synthesis and mechatronics.
            </p>
          </div>
        </div>
      </section>

      <section id="expertise" className="expertise-section">
        <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Technical expertise</h2>
        <dl className="expertise-list">
          <div>
            <dt>Real-time systems</dt>
            <dd>Low-latency processing, multithreading, memory management, profiling, and SIMD optimization.</dd>
          </div>
          <div>
            <dt>Game development</dt>
            <dd>Console and PC development, engine technology, asset pipelines, developer tools, content creation, and scripting.</dd>
          </div>
          <div>
            <dt>Audio programming &amp; DSP</dt>
            <dd>Audio engines, signal processing, synthesis, codecs, and music production software.</dd>
          </div>
          <div>
            <dt>Embedded systems &amp; hardware</dt>
            <dd>Embedded software, microcontrollers, mechatronics, and interactive installations.</dd>
          </div>
        </dl>
        <h3>Languages &amp; technologies</h3>
        <dl className="expertise-tools">
          <div>
            <dt>Languages</dt>
            <dd>C++ · C · C# · Python · AngelScript · Lua · JavaScript · TypeScript · SQL</dd>
          </div>
          <div>
            <dt>Engines &amp; middleware</dt>
            <dd>Unreal Engine · Wwise · Custom game and audio engines</dd>
          </div>
          <div>
            <dt>Systems &amp; performance</dt>
            <dd>Multithreading · SIMD (NEON, AVX2) · Memory management · Profiling · Real-time processing</dd>
          </div>
          <div>
            <dt>Audio</dt>
            <dd>JUCE · VST3 · AAX · Audio Units · Audio codecs</dd>
          </div>
          <div>
            <dt>Tools &amp; infrastructure</dt>
            <dd>Developer tools · Asset pipelines · Build systems · CI/CD · Web services · Databases</dd>
          </div>
          <div>
            <dt>Platforms</dt>
            <dd>Nintendo Switch 2 · Xbox Series X|S · PlayStation 5 · Steam Deck · Steam Frame · Steam Machine · Windows · macOS · Linux · iOS</dd>
          </div>
          <div>
            <dt>Hardware</dt>
            <dd>Microcontrollers · Arduino · Teensy · Raspberry Pi · Embedded C/C++</dd>
          </div>
        </dl>
      </section>

      <CityBanner name="ride-banner" />

      <section id="archive" className="portfolio-section bg-white">
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Project archive</h2>
          <ProjectArchive />
        </div>
      </section>

      {/* Section Divider */}
      <div className="mx-auto section-divider" style={{ maxWidth: '1280px' }}>
        <div className="section-divider-line"></div>
      </div>

      {/* Activities Section */}
      <section id="activities" className="portfolio-section">
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Speaking, writing &amp; mentorship</h2>
          <ActivitiesGrid />
        </div>
      </section>

      <CityBanner name="orbit-banner" />

      {/* Music Section */}
      <section id="music" className="portfolio-section bg-white">
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="section-heading text-3xl font-bold text-center tracking-tight">Music</h2>
          <p className="music-intro">
            In No Exits, I play drums and synthesizers and help produce our recordings.
          </p>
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

    </div>
  )
}
