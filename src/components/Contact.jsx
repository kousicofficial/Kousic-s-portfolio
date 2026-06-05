import React from 'react';
import { Mail, Phone, Code, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section" style={{ background: 'rgba(18, 24, 38, 0.5)' }}>
      <div className="container">
        <div className="fade-in-up">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--gradient-text)', margin: '0 auto 4rem', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          <div className="fade-in-up stagger-1">
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Let's build something great together.</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem', lineHeight: 1.6 }}>
              Whether you have a project in mind, need software solutions for your business, or just want to say hi, feel free to reach out. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <a href="mailto:kouskousic910@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-primary)' }}
                 onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-cyan)'}
                 onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={20} className="text-gradient" />
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.2rem' }}>Email</p>
                  <p style={{ fontSize: '1.05rem', fontWeight: 500 }}>kouskousic910@gmail.com</p>
                </div>
              </a>
              
              <a href="tel:+918778589938" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-primary)' }}
                 onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-cyan)'}
                 onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={20} className="text-gradient" />
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.2rem' }}>Phone</p>
                  <p style={{ fontSize: '1.05rem', fontWeight: 500 }}>+91 8778589938</p>
                </div>
              </a>

              <a href="https://github.com/kousicofficial" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-primary)' }}
                 onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-cyan)'}
                 onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Code size={20} className="text-gradient" />
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.2rem' }}>GitHub</p>
                  <p style={{ fontSize: '1.05rem', fontWeight: 500 }}>kousicofficial</p>
                </div>
              </a>
            </div>
          </div>

          <div className="fade-in-up stagger-2 glass-panel" style={{ padding: '2.5rem' }}>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Name</label>
                <input type="text" className="input-field" placeholder="John Doe" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email</label>
                <input type="email" className="input-field" placeholder="john@example.com" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Message</label>
                <textarea className="input-field" rows="4" placeholder="Your message here..." style={{ resize: 'vertical' }}></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
