import React from 'react';
import { MapPin, ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center' }} className="hero-grid">
          
          <div className="fade-in-up stagger-1" style={{ order: 2 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '999px', marginBottom: '1.5rem', border: '1px solid var(--glass-border)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 10px #10b981' }}></span>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Available for new opportunities</span>
            </div>
            
            <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
              Hi, I'm <br />
              <span className="text-gradient">Kousic</span>
            </h1>
            
            <h2 style={{ fontSize: 'clamp(1.25rem, 2vw, 1.5rem)', color: 'var(--text-secondary)', fontWeight: 400, marginBottom: '1rem' }}>
              Full Stack Web Developer | Software Developer | WordPress Developer
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              <MapPin size={18} />
              <span>Madurai, Tamil Nadu, India</span>
            </div>

            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '2.5rem', lineHeight: 1.8 }}>
              Building Scalable Websites, Business Software & Automation Solutions That Drive Growth.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary">
                View Projects <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>
            </div>
          </div>

          <div className="fade-in-up stagger-2" style={{ order: 1, position: 'relative' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '120%', height: '120%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, rgba(0,0,0,0) 70%)', zIndex: -1 }}></div>
            <div style={{ 
              position: 'relative',
              width: '100%', 
              maxWidth: '400px', 
              margin: '0 auto',
              aspectRatio: '1/1',
              borderRadius: '2rem',
              overflow: 'hidden',
              border: '2px solid var(--glass-border)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
              transform: 'rotate(-2deg)',
              transition: 'transform 0.5s ease'
            }} className="profile-img-container">
              <img 
                src="/profile.jpeg"
                alt="Kousic Profile" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hero-grid { grid-template-columns: 1.2fr 0.8fr !important; }
          .hero-grid > div:nth-child(1) { order: 1 !important; }
          .hero-grid > div:nth-child(2) { order: 2 !important; }
        }
        .profile-img-container:hover { transform: rotate(0deg) scale(1.02) !important; }
      `}</style>
    </section>
  );
}
