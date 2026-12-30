import Image from 'next/image'

export interface PortfolioCardProps {
  title: string
  year: string
  description: string
  image: string
  imageBackground?: string
  imageFit?: 'cover' | 'contain'
  link: string
  tags?: string[]
  recognition?: { label: string; href: string }
  action?: string
}

export default function PortfolioCard({
  title, year, description, image, imageBackground, imageFit = 'contain', link, tags, recognition, action,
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
      <p>{description}</p>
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
