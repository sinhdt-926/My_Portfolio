import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ScrapbookImage } from './ScrapbookImage';
import { RichText } from './RichText';
import { TechLogo } from './TechLogo';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="n-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="n-peek" onClick={(e) => e.stopPropagation()}>
        <div className="n-peek-tape" aria-hidden="true" />

        <div className="n-peek-bar">
          <div className="n-breadcrumb">
            Dự án / <strong>{project.title}</strong>
          </div>
          <button
            type="button"
            className="n-close"
            aria-label="Đóng chi tiết dự án"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="n-peek-body">
          <div className="n-cover-wrap">
            <div className="n-cover">
              <ScrapbookImage
                src={project.image}
                alt={`Ảnh bìa ${project.title}`}
                fileName={project.imageFileName}
                hint={project.imageAspectHint}
              />
            </div>

            <div className="n-cover-overlay">
              <h3 id="modal-project-title" className="n-cover-title">
                <span>{project.emoji}</span>
                <span>{project.title}</span>
              </h3>
              <p className="n-cover-summary">
                <RichText text={project.shortDesc} />
              </p>
            </div>
          </div>

          <div className="n-props">
            <div className="n-prop-label">Thể loại</div>
            <div className="n-prop-val">
              <span className="n-tag-pill">{project.category}</span>
            </div>

            <div className="n-prop-label">Vai trò</div>
            <div className="n-prop-val">
              <strong>{project.role}</strong>
            </div>

            <div className="n-prop-label">Bối cảnh</div>
            <div className="n-prop-val">
              <RichText text={project.organization} />
            </div>

            <div className="n-prop-label">Thời gian</div>
            <div className="n-prop-val">
              <strong>{project.period}</strong>
            </div>

            <div className="n-prop-label">Trạng thái</div>
            <div className="n-prop-val">
              <span className="n-tag-pill n-tag-status">{project.status}</span>
            </div>

            <div className="n-prop-label">Công nghệ</div>
            <div className="n-prop-val">
              <div className="n-tech-list">
                {project.tech.map((t) => (
                  <span key={t} className="n-tag-pill">
                    <TechLogo name={t} size={15} />
                    <span>{t}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <h4 className="n-subhead">Các tính năng &amp; đóng góp chính</h4>
          <ul className="n-bullets">
            {project.features.map((feat, idx) => (
              <li key={idx}>
                <span className="n-check" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <RichText text={feat} />
                </span>
              </li>
            ))}
          </ul>

          {(project.repoUrl || project.demoUrl) && (
            <div className="n-actions">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="x-btn x-btn-red"
                >
                  <TechLogo name="GitHub" size={17} invert />
                  <span>Xem mã nguồn trên GitHub</span>
                  <ExternalLink size={15} />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="x-btn"
                >
                  <ExternalLink size={16} />
                  <span>Chơi thử / Demo</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
