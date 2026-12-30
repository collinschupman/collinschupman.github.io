import PortfolioCard from './PortfolioCard'

const activities = [
  {
    title: 'GDC — Speaker',
    description: 'Upcoming talk: The Whole Team’s Guide to Low-Level Game Audio',
    image: '/gdc-2027-talk.webp',
    imageBackground: '#ef0000',
    link: 'https://schedule.gdconf.com/session/the-whole-teams-guide-to-low-level-game-audio/922332',
    year: '2027',
  },
  {
    title: 'GameSoundCon — Speaker',
    description: 'Demystifying Game Audio Codecs: A Practical Guide',
    image: '/gamesoundcon-2026-talk.webp',
    imageBackground: '#171612',
    link: 'https://whova.com/embedded/speaker_session_detail/xuRbBSeK4S9YpPAsE%408CYZxQYd%40ioNHIESUkX5feDR4%3D/5538164/',
    year: '2026',
  },
  {
    title: 'Oscillators for Real Time Synthesis',
    description: 'Chapter in Game Audio Programming 5, published by CRC Press.',
    image: '/book.webp',
    link: 'https://doi.org/10.1201/9781003519119-3',
    year: '2025',
  },
  {
    title: 'Audio Developer Conference — Mentor',
    description: 'Mentoring aspiring audio software developers through ADC.',
    image: '/adc.webp',
    imageBackground: '#ffffff',
    link: 'https://audio.dev/mentorship/',
    year: '2023–present',
  },
  {
    title: 'Kadenze — Teaching assistant',
    description: 'Helped students build C++ audio plugins with JUCE in Output’s course.',
    image: '/kadenze.webp',
    imageBackground: '#ffffff',
    link: 'https://www.kadenze.com/courses/intro-to-audio-plugin-development/info',
    year: '2019',
  },
  {
    title: 'Gray Area — Creative coding mentor',
    description: 'Guided students through Gray Area’s Creative Code Intensive.',
    image: '/grayArea.png',
    link: 'https://grayarea.org/course/creative-code-intensive/',
    year: '2017',
  },
]

export default function ActivitiesGrid() {
  return (
    <div className="portfolio-grid">
      {activities.map(activity => (
        <PortfolioCard key={activity.title} {...activity} />
      ))}
    </div>
  )
}
