import { recognition } from '@/data/recognition'
import PortfolioCard from './PortfolioCard'
import VideoPreview from './VideoPreview'

const music = [
  {
    title: 'Patience',
    description: 'No Exits · Utopian Voids Fall 2025 Compilation',
    image: '/utopianVoidsComp.webp',
    link: 'https://utopianvoids.bandcamp.com/track/patience',
    year: '2025',
  },
  {
    title: 'Modernized',
    description: 'No Exits · Single',
    image: '/noexitsModernized.webp',
    link: 'https://noexitsla.bandcamp.com/track/modernized',
    recognition: recognition.modernized,
    year: '2021',
  },
  {
    title: 'No Exits EP',
    description: 'No Exits · EP',
    image: '/noexitsEp1.webp',
    link: 'https://noexitsla.bandcamp.com/album/no-exits-ep',
    recognition: recognition.noExitsEP,
    year: '2020',
  },
  {
    title: 'Shapes',
    description: 'No Exits · Single',
    image: '/shapes.webp',
    link: 'https://noexitsla.bandcamp.com/track/shapes',
    recognition: recognition.shapes,
    year: '2019',
  },
]

export default function MusicGrid() {
  return (
    <>
      <div className="portfolio-grid">
        {music.map(item => (
          <PortfolioCard
            key={item.title}
            {...item}
            tags={['Drums', 'Synthesizers', 'Co-production']}
            action="Listen on Bandcamp"
          />
        ))}
      </div>
      <VideoPreview watchOnly youtubeId="qUQ3CPBHPZQ" start={2990} title="No Exits live at Utopian Voids · 2025" />
    </>
  )
}
