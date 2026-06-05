import React from 'react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Responsive Design", "UI/UX Concepts"]
    },
    {
      title: "Backend & Database",
      skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL"]
    },
    {
      title: "CMS & Systems",
      skills: ["WordPress", "CRM Systems", "Business Automation", "QR Registration Systems"]
    },
    {
      title: "Tools & Workflow",
      skills: ["Git", "GitHub", "VS Code", "Vite", "NPM"]
    }
  ];

  return (
    <section id="skills" className="section" style={{ background: 'rgba(18, 24, 38, 0.3)' }}>
      <div className="container">
        <div className="fade-in-up">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--gradient-text)', margin: '0 auto 4rem', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {skillCategories.map((cat, idx) => (
            <div key={idx} className={`fade-in-up stagger-${idx + 1} glass-panel`} style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.75rem' }}>
                {cat.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {cat.skills.map((skill, i) => (
                  <span key={i} style={{ 
                    padding: '0.5rem 1rem', 
                    background: 'rgba(255, 255, 255, 0.03)', 
                    border: '1px solid var(--glass-border)', 
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    transition: 'all 0.3s ease',
                    cursor: 'default'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                    e.currentTarget.style.color = 'var(--text-primary)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = 'var(--glass-border)';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.transform = 'none';
                  }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
