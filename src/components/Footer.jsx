import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ 
      borderTop: '1px solid var(--border-color)', 
      background: 'rgba(11, 15, 25, 0.95)',
      padding: '2rem 0',
      position: 'relative'
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <button onClick={scrollToTop} style={{
          width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
          border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-primary)', transition: 'all 0.3s ease', cursor: 'pointer',
          marginTop: '-3rem', zIndex: 10
        }}
        onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-blue)'; e.currentTarget.style.borderColor = 'var(--accent-blue)'; }}
        onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}
        >
          <ArrowUp size={20} />
        </button>
        
        <div style={{ textAlign: 'center' }}>
          <a href="#" style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', display: 'inline-block', marginBottom: '1rem' }}>
            Kousic<span style={{ color: 'var(--accent-cyan)' }}>.</span>
          </a>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            © 2026 Kousic. Building Technology That Helps Businesses Grow.
          </p>
        </div>
      </div>
    </footer>
  );
}
