import { useState } from 'react';
import { ArrowRight, Code2, Cpu } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import { ScrapbookImage } from './ScrapbookImage';
import { WavyUnderline } from './WavyUnderline';
import { RichText } from './RichText';
import { TechLogo } from './TechLogo';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<'projects' | 'tech'>('projects');

  return (
    <section id="du-an" className="x-section">
      <div className="x-wrap reveal">
        <div className="x-section-head">
          <div className="x-kicker">Tuyển tập dự án</div>
          <h2 className="x-h2">Dự án &amp; Công nghệ</h2>
          <WavyUnderline />
          <p className="x-section-sub">
            Các dự án game mình trực tiếp tham gia thiết kế &amp; lập trình gameplay bằng{' '}
            <strong>Godot 4 &amp; GDScript</strong>, cùng nhóm công nghệ và công cụ mình sử dụng
            hằng ngày.
          </p>
        </div>

        {/* Folder Tabs */}
        <div className="x-tabs" role="tablist" aria-label="Dự án và Công nghệ">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'projects'}
            className={`x-tab ${activeTab === 'projects' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            <Code2 size={18} /> Dự án ({PORTFOLIO_DATA.projects.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tech'}
            className={`x-tab ${activeTab === 'tech' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('tech')}
          >
            <Cpu size={18} /> Công nghệ
          </button>
        </div>

        {/* Tab 1: Projects */}
        {activeTab === 'projects' && (
          <div className="x-cards x-tab-panel" role="tabpanel">
            {PORTFOLIO_DATA.projects.map((project, idx) => (
              <article
                key={project.id}
                className="x-card"
                onClick={() => onSelectProject(project)}
              >
                <div
                  className="x-tape"
                  style={
                    idx % 2 === 0
                      ? { top: '-11px', right: '26px', width: '82px', transform: 'rotate(12deg)' }
                      : { top: '-11px', left: '26px', width: '82px', transform: 'rotate(-10deg)' }
                  }
                />

                <div className="x-card-cover">
                  <ScrapbookImage
                    src={project.image}
                    alt={`Ảnh dự án ${project.title}`}
                    fileName={project.imageFileName}
                    hint={project.imageAspectHint}
                  />
                  <span className="x-card-tag">{project.category}</span>
                </div>

                <h3 className="x-card-title">
                  <span>{project.emoji}</span>
                  <span>{project.title}</span>
                </h3>

                <div className="x-card-role">
                  <strong>{project.role}</strong> · {project.period}
                </div>

                <p className="x-card-desc">
                  <RichText text={project.shortDesc} />
                </p>

                <div className="x-card-techs">
                  {project.tech.map((t) => (
                    <span key={t} className="x-card-tech-pill">
                      <TechLogo name={t} size={14} />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>

                <div className="x-card-footer">
                  <span className="x-card-status">{project.status}</span>
                  <button
                    type="button"
                    className="x-btn x-btn-sm x-card-detail-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                  >
                    Chi tiết <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tab 2: Tech Stack */}
        {activeTab === 'tech' && (
          <div className="x-stack x-tab-panel" role="tabpanel">
            {PORTFOLIO_DATA.techGroups.map((group, idx) => (
              <div key={group.id} className="x-stack-card">
                <div
                  className="x-tape"
                  style={{
                    top: '-11px',
                    left: '50%',
                    width: '76px',
                    height: '20px',
                    transform: `translateX(-50%) rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
                  }}
                />
                <div className="x-stack-head">
                  <h3 className="x-stack-title">{group.title}</h3>
                  <span className="x-stack-count">({group.items.length})</span>
                </div>
                <div className="x-stack-pills">
                  {group.items.map((item) => (
                    <div key={item.name} className="x-tech-tile">
                      <span className="x-tech-logo-wrap" aria-hidden="true">
                        <TechLogo name={item.name} size={20} />
                      </span>
                      <span>{item.name}</span>
                      {item.level && <span className="x-tech-level">({item.level})</span>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
