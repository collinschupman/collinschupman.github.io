import Image from 'next/image'

export interface PortfolioCardProps {
  title: string
  year: string
  story?: string
  description: string
  image: string
  imageBackground?: string
  imageFit?: 'cover' | 'contain'
  link: string
  tags?: string[]
  recognition?: { label: string; href: string }
  detailLinks?: { label: string; href: string }[]
  action?: string
}

export default function PortfolioCard({
  title, year, story, description, image, imageBackground, imageFit = 'contain', link, tags, recognition, detailLinks, action,
}: PortfolioCardProps) {
  const external = /^https?:\/\//.test(link)
  return (
    <article className="portfolio-card">
      <h3>
        <a
          className="card-link"
          href={link}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        >
          {title}
        </a>
      </h3>
      <span className="card-year">{year}</span>
      {story && <p className="card-story">{story}</p>}
      <p>{description}</p>
      {detailLinks && (
        <span className="card-details flex flex-wrap justify-center gap-x-5 gap-y-2">
          {detailLinks.map(({ href, label }) => (
            <a key={href} href={href}>{label} →</a>
          ))}
        </span>
      )}
      {recognition && (
        <span className="card-recognition">
          {recognition.href === link ? recognition.label : (
            <a href={recognition.href} target="_blank" rel="noopener noreferrer">
              {recognition.label}
            </a>
          )}
        </span>
      )}
      {tags && (
        <ul className="project-tags">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      )}
      <div className="card-image" style={{ backgroundColor: imageBackground }}>
        <Image src={image} alt="" fill loading="lazy" style={{ objectFit: imageFit }} />
        {action && <span className="card-action">{action} →</span>}
      </div>
    </article>
  )
}
