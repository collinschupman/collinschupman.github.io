'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { recognition } from '@/data/recognition'
import PortfolioCard, { type PortfolioCardProps } from './PortfolioCard'
import VideoPreview, { type VideoPreviewProps } from './VideoPreview'

const filters = ['All', 'Games', 'Creative Tools', 'Embedded & Interactive'] as const
type Filter = typeof filters[number]
type Project = PortfolioCardProps & {
  category: Exclude<Filter, 'All'> | 'Open Source'
  video?: VideoPreviewProps
}

const featuredProjects: Project[] = [
  {
    title: 'Ear Tuner',
    year: '2026',
    story: 'Open-source headphone tuning for games. Adjust both ears together or tune each one separately.',
    description: 'Built the C++ audio engine and Decky plugin, then extended the same engine to experimental desktop apps for macOS, Windows, and Linux.',
    detailLinks: [
      { label: 'Engineering notes', href: '/ear-tuner/engineering' },
      { label: 'Research', href: '/ear-tuner/research' },
    ],
    tags: ['Open Source', 'Decky', 'Accessibility', 'C++', 'DSP'],
    category: 'Open Source',
    image: '/ear-tuner/cover.svg',
    link: '/ear-tuner',
  },
  {
    title: 'Call of Duty: Modern Warfare 4',
    year: '2026',
    story: 'Nintendo players got their first new Call of Duty in over a decade.',
    description: 'Led audio engineering for the Nintendo Switch 2 port of Call of Duty, covering real-time audio platform bring-up, codecs, asset pipelines, and developer tools.',
    tags: ['C++', 'C#', 'Game audio'],
    category: 'Games',
    image: '/modernWarfare4.webp',
    link: 'https://www.callofduty.com/modernwarfare4/nintendo',
    recognition: recognition.modernWarfare4,
  },
  {
    title: 'Output Arcade',
    year: '2018',
    story: 'Musicians can try new loops without leaving their recording session.',
    description: 'Helped build Arcade’s native audio engine, web interface, and cloud delivery system for new sounds.',
    tags: ['C++', 'Audio Engine', 'Web UI', 'Database', 'Web Services'],
    category: 'Creative Tools',
    image: '/arcadeSquare.webp',
    link: 'https://output.com/products/arcade',
    recognition: recognition.arcade,
    video: { youtubeId: 'StxRq2tKLoY', title: 'Arcade by Output · Product demo' },
  },
  {
    title: 'Lightweave',
    year: '2019',
    story: 'A train rumbles overhead. Waves of light ripple across the underpass.',
    description: 'Programmed microcontrollers in C/C++ to turn street sounds into patterns of light.',
    tags: ['Embedded C/C++', 'Arduino'],
    category: 'Embedded & Interactive',
    image: '/lightweave.webp',
    link: 'https://www.futureforms.us/lightweave',
    recognition: recognition.lightweave,
    video: {
      youtubeId: 'UTdQ0ZBZPkw',
      title: 'Lightweave · Award video',
      alternate: { href: 'https://vimeo.com/334038108', label: 'Studio film' },
    },
  },
]

const projects: Project[] = [
  {
    title: 'Call of Duty: Black Ops 7',
    year: '2025',
    description: 'Ported the audio engine into existing tools for game-accurate playback.',
    tags: ['C++', 'C#'],
    category: 'Games',
    image: '/bo7Square.webp',
    link: 'https://www.callofduty.com/store/games/blackops7',
  },
  {
    title: 'Call of Duty: Black Ops 6',
    year: '2024',
    description: 'Independently built the real-time monitoring tool for the game’s audio systems.',
    tags: ['C++', 'C#'],
    category: 'Games',
    image: '/bo6Square.webp',
    link: 'https://www.callofduty.com/store/games/blackops6',
    recognition: recognition.blackOps6,
  },
  {
    title: 'Output Creator',
    year: '2025',
    description: 'Helped build Output’s desktop app for finding and remixing samples.',
    tags: ['C++', 'Web UI', 'Desktop software'],
    category: 'Creative Tools',
    image: '/creator.webp',
    imageFit: 'contain',
    link: 'https://output.com/products/creator',
  },
  {
    title: 'Thermal',
    year: '2020',
    description: 'Developed native audio and web UI features for a distortion plugin.',
    tags: ['C++', 'Web UI', 'DSP', 'Distortion'],
    category: 'Creative Tools',
    image: '/thermalSquare.jpg',
    link: 'https://output.com/products/thermal',
    recognition: recognition.thermal,
  },
  {
    title: 'Portal',
    year: '2019',
    description: 'Worked across the audio engine and interface of a granular effects plugin.',
    tags: ['C++', 'Web UI', 'DSP', 'Granular Synthesis'],
    category: 'Creative Tools',
    image: '/portalSquare.webp',
    link: 'https://output.com/products/portal',
    recognition: recognition.portal,
  },
  {
    title: 'Movement',
    year: '2016',
    description: 'Built audio and UI features for real-time rhythmic modulation.',
    tags: ['C++', 'Web UI', 'DSP', 'Modulation'],
    category: 'Creative Tools',
    image: '/movementSquare.webp',
    link: 'https://output.com/products/movement',
  },
  {
    title: 'Murmur Wall',
    year: '2014',
    description: 'Wrote embedded code for an interactive wall of sound and light.',
    tags: ['Embedded C/C++', 'Arduino'],
    category: 'Embedded & Interactive',
    image: '/murmurwall.webp',
    link: recognition.murmurWall.href,
    recognition: recognition.murmurWall,
  },
  {
    title: '4480 Pixels in Space',
    year: '2016',
    description: 'Helped program a light sculpture that visualizes live survey data.',
    tags: ['Embedded C/C++', 'Arduino'],
    category: 'Embedded & Interactive',
    image: '/4800.webp',
    link: 'https://www.futureforms.us/4480-pixels-in-space',
  },
  {
    title: 'Bitstream',
    year: '2015',
    description: 'Embedded software that turns live Bitly traffic into patterns of light.',
    tags: ['Embedded C/C++', 'Arduino'],
    category: 'Embedded & Interactive',
    image: '/bitstream.webp',
    link: 'https://www.futureforms.us/bitstream',
  },
  {
    title: 'Data Lantern',
    year: '2015',
    description: 'Programmed microcontrollers to signal transit arrivals with light.',
    tags: ['Embedded C/C++', 'Arduino'],
    category: 'Embedded & Interactive',
    image: '/datalantern.webp',
    link: 'https://www.futureforms.us/data-lantern',
    recognition: recognition.dataLantern,
  },
]

projects.sort((a, b) => Number(b.year) - Number(a.year))

function renderProject(project: Project) {
  return (
    <PortfolioCard
      key={project.title}
      {...project}
      imageFit={project.imageFit ?? 'cover'}
      action="View project"
    />
  )
}

export function FeaturedProjects() {
  return (
    <div className="featured-grid">
      {featuredProjects.map(project => (
        <div className="featured-item" key={project.title}>
          {renderProject(project)}
          {project.video && <VideoPreview {...project.video} iconOnly />}
        </div>
      ))}
    </div>
  )
}

export function ProjectArchive() {
  const [selected, setSelected] = useState<Filter>('All')
  const matches = selected === 'All' ? projects : projects.filter(project => project.category === selected)

  return (
    <details onToggle={event => {
      if (!event.currentTarget.open) setSelected('All')
    }}>
      <summary className="archive-toggle">
        <span>Explore all projects</span>
        <span>Show fewer projects</span>
        <ChevronDown size={18} aria-hidden />
      </summary>
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {filters.map(category => (
          <button
            key={category}
            type="button"
            aria-pressed={selected === category}
            aria-controls="project-grid"
            onClick={() => setSelected(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {matches.length} {matches.length === 1 ? 'project' : 'projects'} shown
      </p>
      <div className="portfolio-grid" id="project-grid">
        {matches.map(renderProject)}
      </div>
    </details>
  )
}
