'use client'

import { useState } from 'react'
import ProjectsGrid from '@/components/ProjectsGrid'
import ActivitiesGrid from '@/components/ActivitiesGrid'
import MusicGrid from '@/components/MusicGrid'

const profileImages = ['/profile.jpg', '/profile2.jpeg', '/profile4.jpg', '/profile5.jpeg', '/profile6.jpeg']

export default function Home() {
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0)

  const handleProfileClick = () => {
    setCurrentProfileIndex((prev) => (prev + 1) % profileImages.length)
  }

  return (
    <div className="text-black min-h-screen" style={{ backgroundColor: '#FAF8F3' }}>
      {/* Hero Section */}
      <section className="mx-auto px-6 pb-32" style={{ maxWidth: '1280px', paddingTop: 'clamp(2rem, 10vw, 8rem)' }}>
        <div className="hero-grid">
          <div className="profile-container">
            <div 
              className="relative overflow-hidden flex-shrink-0 profile-image" 
              style={{ borderRadius: '50%', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)' }}
            >
              <img
                src={profileImages[currentProfileIndex]}
                alt="Collin Schupman"
                className="w-full h-full object-cover"
                style={{ 
                  transition: 'opacity 0.3s ease-in-out',
                  objectPosition: 'center center'
                }}
              />
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentProfileIndex((prev) => (prev - 1 + profileImages.length) % profileImages.length)}
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.2s',
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 1)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'}
            >
              ‹
            </button>
            <button
              onClick={() => setCurrentProfileIndex((prev) => (prev + 1) % profileImages.length)}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.2s',
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 1)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'}
            >
              ›
            </button>

            {/* Dots Indicator */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px' }}>
              {profileImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentProfileIndex(index)}
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: currentProfileIndex === index ? '#2563eb' : '#d1d5db',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    padding: 0,
                  }}
                  aria-label={`Go to photo ${index + 1}`}
                />
              ))}
            </div>
          </div>
          <div>
            <div style={{ marginBottom: '3rem' }}>
              <h2 className="text-2xl font-bold mb-4">Connect</h2>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <a href="mailto:collinschupman@gmail.com" className="hover:opacity-70 transition text-blue-600 hover:text-blue-800" title="Email" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  Email
                </a>
                <a href="https://www.linkedin.com/in/cschupman/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition text-blue-600 hover:text-blue-800" title="LinkedIn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">About me</h2>
              <div className="text-base text-gray-700 leading-relaxed" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <p>
                  Hi, I'm a creative technologist and musician with a deep interest in video games and technology that empowers creativity.
                </p>
                <p>
                  I live in Los Angeles and currently work at <a href="https://www.riotgames.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">Riot Games</a> on an Unpublished R&amp;D title.
                </p>
                <p>
                  Before working in games, I engineered audio technology for the Call of Duty franchise at <a href="https://www.highmoon.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">High Moon Studios</a> for a couple of years. I also engineered audio plugins and desktop audio software at <a href="https://output.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">Output, Inc.</a> Prior to that, I built interactive exhibition systems for <a href="https://futurecitieslab.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">Future Cities Labs</a>, developed iOS applications at <a href="https://www.yeti.co/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">Yeti LLC</a>, and tutored mathematics. I began my career as an audio engineer at Gas Powered Games (now defunct).
                </p>
                <p>
                  I earned my bachelor's degree from the University of Washington's <a href="https://dxarts.washington.edu/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">Digital Arts and Experimental Media (DXARTS)</a> program, with a focus on audio programming, music, mechatronics, and general computer science.
                </p>
                <p>
                  I wear many hats across engineering, design, QA, product and business to ship products of great value to customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="mx-auto section-divider" style={{ maxWidth: '1280px' }}>
        <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, #e5e7eb 20%, #e5e7eb 80%, transparent)' }}></div>
      </div>

      {/* Projects Section */}
      <section id="projects" className="py-32 bg-white" style={{ marginTop: '120px' }}>
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="text-3xl font-bold text-center tracking-tight" style={{ marginBottom: '4rem' }}>Projects:</h2>
          <ProjectsGrid />
        </div>
      </section>

      {/* Section Divider */}
      <div className="mx-auto section-divider" style={{ maxWidth: '1280px' }}>
        <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, #e5e7eb 20%, #e5e7eb 80%, transparent)' }}></div>
      </div>

      {/* Activities Section */}
      <section id="activities" className="py-32" style={{ marginTop: '120px' }}>
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="text-3xl font-bold text-center tracking-tight" style={{ marginBottom: '4rem' }}>Education/Outreach:</h2>
          <ActivitiesGrid />
        </div>
      </section>

      {/* Section Divider */}
      <div className="mx-auto section-divider" style={{ maxWidth: '1280px' }}>
        <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, #e5e7eb 20%, #e5e7eb 80%, transparent)' }}></div>
      </div>

      {/* Music Section */}
      <section id="music" className="py-32 bg-white" style={{ marginTop: '120px' }}>
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="text-3xl font-bold text-center tracking-tight" style={{ marginBottom: '4rem' }}>Music:</h2>
          <MusicGrid />
        </div>
      </section>



      {/* Press Section */}
      <section id="press" className="py-32" style={{ marginTop: '120px' }}>
        <div className="mx-auto px-6" style={{ maxWidth: '1280px' }}>
          <h2 className="text-3xl font-bold text-center tracking-tight" style={{ marginBottom: '4rem' }}>Press:</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <li style={{ paddingBottom: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', marginBottom: '1rem' }}>
                  <iframe
                    src="https://www.youtube.com/embed/KOjUDyuSC70"
                    title="More Modern Warfare 4 Gameplay - Sound Design & Proximity Chat"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                  />
                </div>
                <a
                  href="https://www.youtube.com/watch?v=KOjUDyuSC70"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 hover:underline transition text-lg"
                >
                  More Modern Warfare 4 Gameplay - Sound Design &amp; Proximity Chat
                </a>
              </li>
              <li style={{ paddingBottom: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
                <a 
                  href="https://www.callofduty.com/blog/2024/10/call-of-duty-black-ops-6-dynamic-soundscape-audio-intel" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 hover:underline transition text-lg"
                >
                  Call of Duty: Black Ops 6 - Dynamic Soundscape Audio Intel
                </a>
              </li>
              <li style={{ paddingBottom: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
                <a 
                  href="https://variety.com/2025/gaming/news/game-audio-network-guild-2026-nominees-1236609132/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 hover:underline transition text-lg"
                >
                  Game Audio Network Guild 2026 Nominees - Variety
                </a>
              </li>
              <li style={{ paddingBottom: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
                <a 
                  href="https://embody.co/pages/cod?currency=USD" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 hover:underline transition text-lg"
                >
                  Embody x Call of Duty Partnership
                </a>
              </li>
              <li style={{ paddingBottom: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
                <a
                  href="https://www.destroyexist.com/2021/06/no-exits-modernized.html" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 hover:underline transition text-lg"
                >
                  No Exits - Modernized - Destroy//Exist
                </a>
              </li>
              <li>
                <a 
                  href="https://www.engadget.com/2016-07-25-san-francisco-light-art-bay-bridge-lights.html" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 hover:underline transition text-lg"
                >
                  San Francisco Light Art - Bay Bridge Lights - Engadget
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

    </div>
  )
}
