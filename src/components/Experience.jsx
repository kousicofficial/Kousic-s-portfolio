import React from 'react';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: "Web & Software Developer",
      company: "Reach Skyline, Madurai",
      period: "Current",
      type: "work",
      responsibilities: [
        "Full Stack Website Development",
        "WordPress Development",
        "CRM Development & Software Development",
        "Business Automation Solutions",
        "API Integration & Database Management"
      ]
    },
    {
      title: "MERN Stack Developer Intern",
      company: "NOTASCO Technologies",
      period: "Previous",
      type: "work",
      responsibilities: [
        "Frontend Development",
        "Backend API Development",
        "MongoDB Integration",
        "React.js Applications"
      ]
    },
    {
      title: "B.E Computer Science and Engineering",
      company: "Ultra College of Engineering and Technology",
      period: "2021 - 2025",
      type: "education",
      responsibilities: []
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="fade-in-up">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--gradient-text)', margin: '0 auto 4rem', borderRadius: '2px' }}></div>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
          {/* Timeline Line */}
          <div style={{ position: 'absolute', left: '24px', top: '0', bottom: '0', width: '2px', background: 'var(--glass-border)', zIndex: 0 }}></div>

          {experiences.map((exp, idx) => (
            <div key={idx} className={`fade-in-up stagger-${idx + 1}`} style={{ position: 'relative', paddingLeft: '4rem', marginBottom: idx === experiences.length - 1 ? '0' : '3rem' }}>
              {/* Timeline Dot */}
              <div style={{ 
                position: 'absolute', left: '16px', top: '0', width: '18px', height: '18px', 
                borderRadius: '50%', background: 'var(--bg-color)', border: '4px solid var(--accent-purple)', 
                zIndex: 1, transform: 'translateX(-2px)' 
              }}></div>

              <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {exp.type === 'work' ? <Briefcase size={20} className="text-gradient" /> : <GraduationCap size={20} className="text-gradient" />}
                      {exp.title}
                    </h3>
                    <p style={{ color: 'var(--accent-cyan)', fontWeight: 500, fontSize: '1.05rem' }}>{exp.company}</p>
                  </div>
                  <div className="badge" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Calendar size={14} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {exp.responsibilities.length > 0 && (
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.5rem' }}>
                    {exp.responsibilities.map((task, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                        <span style={{ color: 'var(--accent-blue)', marginTop: '0.2rem' }}>▹</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
