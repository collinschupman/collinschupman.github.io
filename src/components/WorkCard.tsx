'use client'

import Image from 'next/image'

interface WorkCardProps {
  title: string
  description: string
  image?: string
  link?: string
}

export default function WorkCard({ title, description, image, link }: WorkCardProps) {
  const cardContent = (
    <div style={{ width: '100%' }}>
      <style jsx>{`
        .work-card {
          position: relative;
          cursor: pointer;
        }
        .work-image {
          width: 100%;
          aspect-ratio: 1;
          border-radius: 0 0 var(--radius) var(--radius);
          border: 1px solid var(--line);
          overflow: hidden;
          position: relative;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
          transition: box-shadow 0.3s;
        }
        .work-image:hover {
          box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
        }
        .work-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(0, 0, 0, 0);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          opacity: 0;
          transition: all 0.3s;
        }
        .work-image:hover .work-overlay {
          background-color: rgba(0, 0, 0, 0.85);
          opacity: 1;
        }
        .work-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--ink);
          text-align: center;
          margin-top: 0;
          transition: color 0.3s;
          padding: 0.5rem;
          background-color: var(--paper);
          border-radius: var(--radius) var(--radius) 0 0;
          border: 1px solid var(--line);
          border-bottom: none;
        }
        .work-card:hover .work-title {
          color: var(--accent-dark);
          background-color: var(--accent-soft);
          border-color: var(--accent);
        }
      `}</style>
      <div className="work-card" style={{ boxShadow: '0 10px 20px rgba(0, 0, 0, 0.15)' }}>
        <h3 className="work-title">{title}</h3>
        <div className="work-image">
          {image ? (
            <Image src={image} alt={title} fill style={{ objectFit: 'contain', backgroundColor: 'var(--paper)' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}>No image</div>
          )}
          <div className="work-overlay">
            <p style={{ fontSize: '0.875rem', color: 'white', textAlign: 'center', lineHeight: '1.5' }}>{description}</p>
            {link && (
              <p style={{ fontSize: '0.75rem', color: 'var(--ink)', marginTop: '0.75rem' }}>Click to learn more →</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  if (link) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'block' }}>
        {cardContent}
      </a>
    )
  }

  return cardContent
}
