import React from 'react';
import { Code, Server, LayoutTemplate } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <LayoutTemplate size={24} className="text-gradient" />,
      title: "Frontend Development",
      desc: "Creating responsive, accessible, and dynamic user interfaces using modern frameworks."
    },
    {
      icon: <Server size={24} className="text-gradient" />,
      title: "Backend & Systems",
      desc: "Building scalable APIs, databases, and robust server-side architectures."
    },
    {
      icon: <Code size={24} className="text-gradient" />,
      title: "Business Automation",
      desc: "Developing custom CRMs and automation tools to streamline workflows."
    }
  ];

  return (
    <section id="about" className="section" style={{ background: 'rgba(18, 24, 38, 0.3)' }}>
      <div className="container">
        <div className="fade-in-up">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            About <span className="text-gradient">Me</span>
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--gradient-text)', margin: '0 auto 3rem', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>
          <div className="fade-in-up stagger-1 glass-panel">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Who I am</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              I am a passionate Full Stack Developer specializing in modern web development, software development, WordPress solutions, CRM systems, and business automation.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.05rem' }}>
              I have extensive experience building scalable websites, registration systems, healthcare solutions, educational portals, and enterprise software applications that drive real business growth.
            </p>
            <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', borderLeft: '4px solid var(--accent-blue)' }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Currently Working As</p>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Web & Software Developer</h4>
              <a href="https://reachskyline.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-cyan)', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                @ Reach Skyline, Madurai
              </a>
            </div>
          </div>

          <div className="fade-in-up stagger-2" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {features.map((feature, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {feature.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{feature.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
