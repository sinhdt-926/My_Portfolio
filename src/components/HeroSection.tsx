import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { RichText } from './RichText';
import { TechLogo } from './TechLogo';

export function HeroSection() {
  const { hero, profile } = PORTFOLIO_DATA;
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = hero.typingRoles[roleIdx];
    const speed = isDeleting ? 36 : 62;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, displayText.length + 1);
        setDisplayText(next);
        if (next === currentRole) {
          window.setTimeout(() => setIsDeleting(true), 1700);
        }
      } else {
        const next = currentRole.slice(0, displayText.length - 1);
        setDisplayText(next);
        if (next === '') {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % hero.typingRoles.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, roleIdx, hero.typingRoles]);

  return (
    <section id="trang-chu" className="x-hero">
      <div className="x-wrap x-hero-grid">
        {/* Left Column */}
        <div>
          <div className="x-badge x-hero-fade" style={{ '--delay': '0ms' } as CSSProperties}>
            <span className="x-pulse-dot" />
            <span>{profile.locationShort}</span>
          </div>

          <h1 className="x-cutout-h1" aria-label="GAME DEV.">
            <span className="x-cutout-row">
              {hero.cutoutRow1.map((item, i) => (
                <span
                  key={i}
                  className={`x-cutout-letter style-${item.style}`}
                  style={
                    {
                      '--rot': `${item.rotate}deg`,
                      '--delay': `${80 + i * 70}ms`,
                    } as CSSProperties
                  }
                >
                  {item.char}
                </span>
              ))}
            </span>
            <span className="x-cutout-row is-offset">
              {hero.cutoutRow2.map((item, i) => (
                <span
                  key={i}
                  className={`x-cutout-letter style-${item.style}`}
                  style={
                    {
                      '--rot': `${item.rotate}deg`,
                      '--delay': `${360 + i * 70}ms`,
                    } as CSSProperties
                  }
                >
                  {item.char}
                </span>
              ))}
              <span
                className="x-cutout-dot"
                style={{ '--delay': '600ms' } as CSSProperties}
                aria-hidden="true"
              />
            </span>
          </h1>

          <div className="x-signature x-hero-fade" style={{ '--delay': '420ms' } as CSSProperties}>
            {profile.fullName}
          </div>

          <div
            className="x-typing-line x-hero-fade"
            style={{ '--delay': '480ms' } as CSSProperties}
            aria-live="polite"
          >
            <span>{displayText}</span>
            <span className="x-caret" aria-hidden="true" />
          </div>

          <p className="x-hero-bio x-hero-fade" style={{ '--delay': '540ms' } as CSSProperties}>
            <RichText text={hero.bio} />
          </p>

          <div className="x-hero-pills x-hero-fade" style={{ '--delay': '600ms' } as CSSProperties}>
            {hero.techPills.map((pill) => (
              <span key={pill} className="x-pill">
                <TechLogo name={pill} size={16} />
                <span>{pill}</span>
              </span>
            ))}
          </div>

          <div
            className="x-hero-actions x-hero-fade"
            style={{ '--delay': '660ms' } as CSSProperties}
          >
            <a href="#du-an" className="x-btn x-btn-red">
              Xem dự án <ArrowRight size={17} />
            </a>
            <a href="#lien-he" className="x-btn">
              <Mail size={16} /> Liên hệ
            </a>

            <div className="x-hero-socials">
              <a
                href={`mailto:${profile.email}`}
                className="x-social-btn"
                aria-label="Gửi Email"
                title={profile.email}
              >
                <Mail size={18} />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="x-social-btn"
                aria-label="GitHub"
                title={profile.githubDisplay}
              >
                <TechLogo name="GitHub" size={19} />
              </a>
              <a
                href={profile.phoneHref}
                className="x-social-btn"
                aria-label="Điện thoại"
                title={profile.phoneDisplay}
              >
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Scrapbook Desk Collage */}
        <div className="x-desk">
          <div className="x-codecard">
            <div
              className="x-tape"
              style={{ top: '-12px', left: '28px', transform: 'rotate(-8deg)' }}
            />
            <div className="x-codecard-head">
              <div className="x-codecard-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>profile.gd</span>
            </div>
            <pre>
              <code>
                <span className="tok-kw">extends</span>{' '}
                <span className="tok-type">Node</span>
                {'\n'}
                <span className="tok-kw">const</span> DEV = {'{'}
                {'\n'}
                {'  '}
                <span className="tok-str">&quot;name&quot;</span>:{' '}
                <span className="tok-str">&quot;Trường Sinh&quot;</span>,
                {'\n'}
                {'  '}
                <span className="tok-str">&quot;engine&quot;</span>: [
                <span className="tok-str">&quot;Godot 4&quot;</span>,{' '}
                <span className="tok-str">&quot;Unity&quot;</span>],
                {'\n'}
                {'  '}
                <span className="tok-str">&quot;focus&quot;</span>:{' '}
                <span className="tok-str">&quot;Gameplay Systems&quot;</span>,
                {'\n'}
                {'  '}
                <span className="tok-str">&quot;open_to_intern&quot;</span>:{' '}
                <span className="tok-bool">true</span>
                {'\n'}
                {'}'}
                {'\n'}
                <span className="tok-kw">func</span>{' '}
                <span className="tok-fn">_ready</span>():{' '}
                <span className="tok-fn">build_game</span>(DEV)
              </code>
            </pre>
          </div>

          <div className="x-note-todo">
            <div className="x-pushpin" aria-hidden="true" />
            <p className="x-note-todo-title">To-do tuần này:</p>
            <ul>
              {hero.todos.map((item, idx) => (
                <li key={idx} className={item.done ? 'is-done' : ''}>
                  <span>{item.done ? '✓' : '☐'}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="x-stamp" aria-label="Open to Intern 2026">
            <span className="x-stamp-top">{hero.stampTop}</span>
            <span className="x-stamp-main">{hero.stampMain}</span>
            <span className="x-stamp-bottom">{hero.stampBottom}</span>
          </div>

          <div className="x-scrawl">{hero.scrawl}</div>
        </div>
      </div>
    </section>
  );
}
