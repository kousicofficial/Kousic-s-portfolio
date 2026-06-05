import React, { useState } from 'react';
import { ExternalLink, Activity } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: "Chennai GEM Hospital",
      type: "website",
      link: "https://chennaigemhospital.in",
      desc: "Healthcare website developed with patient-focused design, service information, and responsive user experience.",
      tags: ["WordPress", "Healthcare", "UI/UX"]
    },
    {
      title: "Universe Book of World Records",
      type: "website",
      link: "https://universebookofworldrecords.com/",
      desc: "International records platform with dynamic content management and responsive design.",
      tags: ["CMS", "Dynamic", "Responsive"]
    },
    {
      title: "TATA CRM Software",
      type: "software",
      status: "In Development",
      desc: "Enterprise CRM software focusing on workflow automation and customer management.",
      tags: ["React", "Node.js", "Enterprise"]
    },
    {
      title: "QR Registration Software",
      type: "software",
      desc: "QR-based participant registration and verification system for corporate and healthcare events.",
      tags: ["MERN", "Automation", "Events"]
    },
    {
      title: "MERN E-Commerce",
      type: "software",
      desc: "Complete platform with authentication, cart management, order processing, and admin features.",
      tags: ["MongoDB", "Express", "React", "Node"]
    },
    {
      title: "MSPVL Polytechnic College",
      type: "website",
      link: "https://ms-pl.vercel.app/",
      desc: "Modern Polytechnic college website  with course information",
      tags: ["React", "Real Estate"]
    },
    {
      title: "Supreme Hospitals",
      type: "website",
      link: "https://supremehospitals.in",
      desc: "Premium hospital website with healthcare service presentation and patient engagement features.",
      tags: ["Healthcare", "WordPress"]
    },
    {
      title: "Kanchi University Campaign",
      type: "website",
      link: "https://kanchiuniv.ac.in/admission-2026/general-admissions/",
      desc: "Multiple high-converting admission landing pages for university lead generation campaigns.",
      tags: ["Landing Pages", "Lead Gen", "Education"]
    }
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.type === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="fade-in-up">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--gradient-text)', margin: '0 auto 3rem', borderRadius: '2px' }}></div>
        </div>

        <div className="fade-in-up" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {['all', 'website', 'software'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '0.5rem 1.5rem',
              borderRadius: '999px',
              border: `1px solid ${filter === f ? 'var(--accent-blue)' : 'var(--glass-border)'}`,
              background: filter === f ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
              color: filter === f ? 'var(--text-primary)' : 'var(--text-secondary)',
              textTransform: 'capitalize',
              transition: 'all 0.3s ease'
            }}>
              {f === 'all' ? 'All Projects' : f === 'website' ? 'Websites' : 'Software Solutions'}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="glass-panel fade-in-up stagger-1" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '0', overflow: 'hidden' }}>
              <div style={{ padding: '2rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ padding: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', color: 'var(--accent-blue)' }}>
                    {project.type === 'software' ? <Activity size={24} /> : <ExternalLink size={24} />}
                  </div>
                  {project.status && (
                    <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', borderRadius: '999px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                      {project.status}
                    </span>
                  )}
                </div>
                
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', flexGrow: 1 }}>{project.desc}</p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {project.tags.map((tag, i) => (
                    <span key={i} style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>#{tag}</span>
                  ))}
                </div>
              </div>
              
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  padding: '1rem', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--glass-border)',
                  color: 'var(--accent-cyan)', fontSize: '0.9rem', fontWeight: 500
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}>
                  View Live <ExternalLink size={16} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
