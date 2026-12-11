import { Code2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ScrapbookImage } from './ScrapbookImage';
import { WavyUnderline } from './WavyUnderline';
import { RichText } from './RichText';
import { TechLogo } from './TechLogo';

export function AboutSection() {
  const { about, profile } = PORTFOLIO_DATA;

  return (
    <section id="gioi-thieu" className="x-section">
      <div className="x-wrap x-about-grid reveal">
        {/* Left: Rotated Polaroid */}
        <div className="x-polaroid-wrap">
          <svg
            className="x-doodle-star"
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M22 3L25.5 16.5L39 14L28.5 23L35 36L22 28.5L9 36L15.5 23L5 14L18.5 16.5L22 3Z"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
              fill="#f7e27a"
            />
          </svg>

          <div className="x-polaroid">
            <div
              className="x-tape"
              style={{ top: '-12px', left: '50%', transform: 'translateX(-50%) rotate(2deg)' }}
            />
            <div className="x-polaroid-frame">
              <ScrapbookImage
                src={profile.avatarImage}
                alt={`Ảnh chân dung ${profile.fullName}`}
                fileName={profile.avatarFileName}
                hint="Tỷ lệ 4:5 · Ảnh chân dung Polaroid"
              />
            </div>
            <div className="x-polaroid-caption">{profile.polaroidCaption}</div>
          </div>
        </div>

        {/* Right: Bio + Taped Stat Notes */}
        <div>
          <div className="x-kicker">{about.kicker}</div>
          <h2 className="x-h2">{about.heading}</h2>
          <WavyUnderline />

          <p className="x-about-greeting">
            {about.greetingPrefix}
            <span className="x-highlight">{profile.fullName}</span>
          </p>

          {about.paragraphs.map((p, idx) => (
            <p key={idx} className="x-about-bio">
              <RichText text={p} />
            </p>
          ))}

          <div className="x-stats-row">
            {about.stats.map((stat, idx) => (
              <div key={idx} className={`x-stat-note is-${stat.variant}`}>
                <div
                  className="x-tape"
                  style={{
                    top: '-11px',
                    left: '50%',
                    width: '74px',
                    height: '20px',
                    transform: `translateX(-50%) rotate(${idx === 0 ? -3 : 4}deg)`,
                  }}
                />
                <div className="x-stat-value">{stat.value}</div>
                <div className="x-stat-label">{stat.label}</div>
                <div className="x-stat-sub">{stat.sublabel}</div>
              </div>
            ))}
          </div>

          <div className="x-about-actions">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="x-btn x-btn-red"
            >
              <TechLogo name="GitHub" size={17} invert /> Xem GitHub
            </a>
            <a href="#du-an" className="x-btn">
              <Code2 size={17} /> Xem dự án
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
