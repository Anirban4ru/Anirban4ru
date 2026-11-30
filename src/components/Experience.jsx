import { GraduationCap, Briefcase, Award, Globe2, BookOpen } from 'lucide-react';
import { content } from '../data/content';
import './Experience.css';

export default function Experience() {
  const { experience } = content;
  const { education, work, honors, languages } = experience;

  return (
    <section className="section-wrapper experience-section" id="experience">
      <div className="site-container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="eyebrow-dot"></span>
            <span>{experience.eyebrow}</span>
          </div>
          <h2 className="section-headline">{experience.headline}</h2>
        </div>

        <div className="experience-layout-grid">
          {/* Pillar 1: Work Experience */}
          <div className="experience-pillar">
            <div className="pillar-header">
              <div className="pillar-header-left">
                <div className="pillar-icon-wrap">
                  <Briefcase size={20} />
                </div>
                <div>
                  <span className="pillar-eyebrow">INDUSTRY TRACK</span>
                  <h3 className="pillar-title">Work Experience</h3>
                </div>
              </div>
              <span className="pillar-badge">2 Roles · SDE & Data</span>
            </div>

            <div className="pillar-cards-stack">
              {work.map((job, jobIdx) => (
                <div key={jobIdx} className="exp-card work-card">
                  <div className="exp-card-header">
                    <div className="exp-card-header-main">
                      <span className="exp-timeline-badge">{job.period}</span>
                      <h4 className="exp-title">{job.role}</h4>
                      <p className="exp-subtitle">{job.company}</p>
                    </div>
                  </div>

                  <ul className="exp-bullets-list">
                    {job.bullets.map((bullet, idx) => (
                      <li key={idx} className="exp-bullet-item">
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {job.skills && job.skills.length > 0 && (
                    <div className="exp-skills-row">
                      {job.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="exp-skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Pillar 2: Education & Credentials */}
          <div className="experience-pillar">
            <div className="pillar-header">
              <div className="pillar-header-left">
                <div className="pillar-icon-wrap">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <span className="pillar-eyebrow">ACADEMIC TRACK</span>
                  <h3 className="pillar-title">Education & Credentials</h3>
                </div>
              </div>
              <span className="pillar-badge">B.Tech CSE · 8.01 GPA</span>
            </div>

            <div className="pillar-cards-stack">
              {/* Education Card */}
              <div className="exp-card education-card">
                <div className="exp-card-header">
                  <div className="exp-card-header-main">
                    <span className="exp-timeline-badge">{education.timeline}</span>
                    <h4 className="exp-title">{education.degree}</h4>
                    <p className="exp-subtitle">{education.minor}</p>
                  </div>
                </div>

                <div className="exp-institution-row">
                  <span className="institution-name">{education.institution}</span>
                  <span className="gpa-pill">Cumulative GPA: {education.gpa}</span>
                </div>

                <div className="coursework-block">
                  <span className="coursework-label">
                    <BookOpen size={14} />
                    <span>Key Coursework</span>
                  </span>
                  <div className="coursework-tags">
                    {education.coursework.map((course, idx) => (
                      <span key={idx} className="course-tag">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Honors & Certifications */}
              <div className="exp-card honors-card">
                <div className="exp-card-header">
                  <div className="exp-icon-wrap honors-icon">
                    <Award size={18} />
                  </div>
                  <div>
                    <span className="exp-timeline-badge">RECOGNITION</span>
                    <h4 className="exp-title">Honors & Certifications</h4>
                  </div>
                </div>

                <div className="honors-list">
                  {honors.map((item, idx) => (
                    <div key={idx} className="honor-item">
                      <h5 className="honor-title">{item.title}</h5>
                      <p className="honor-detail">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages Spoken */}
              <div className="exp-card languages-card">
                <div className="exp-card-header">
                  <div className="exp-icon-wrap">
                    <Globe2 size={18} />
                  </div>
                  <div>
                    <span className="exp-timeline-badge">COMMUNICATION</span>
                    <h4 className="exp-title">Languages Spoken</h4>
                  </div>
                </div>
                <div className="languages-tags">
                  {languages.map((lang, idx) => (
                    <span key={idx} className="lang-tag">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
