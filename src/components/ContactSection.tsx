import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { WavyUnderline } from './WavyUnderline';
import { TechLogo } from './TechLogo';

export function ContactSection() {
  const { profile } = PORTFOLIO_DATA;
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      `[Portfolio] Lời nhắn từ ${name.trim()}`
    )}&body=${encodeURIComponent(
      `Người gửi: ${name.trim()}\nLiên hệ: ${contact.trim()}\n\nNội dung:\n${message.trim()}`
    )}`;

    setSubmittedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <section id="lien-he" className="x-section">
      <div className="x-wrap reveal">
        <div className="x-section-head">
          <div className="x-kicker">Liên hệ</div>
          <h2 className="x-h2">Cùng làm gì đó nhé?</h2>
          <WavyUnderline />
          <p className="x-section-sub">
            Mình luôn sẵn sàng trao đổi về cơ hội <strong>thực tập Game Developer</strong>, dự án
            hợp tác hoặc chia sẻ kinh nghiệm làm Game.
          </p>
        </div>

        <div className="x-contact-grid">
          {/* Left: Binder-hole Ruled Letter Form */}
          <form className="x-letter" onSubmit={handleSubmit}>
            <div className="x-binder-holes" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="x-letter-head">
              <h3 className="x-letter-title">Gửi lời nhắn</h3>
              <span className="x-letter-badge" aria-hidden="true">
                <Send size={18} />
              </span>
            </div>

            <div className="x-field">
              <label htmlFor="contact-name">Họ và tên</label>
              <input
                id="contact-name"
                type="text"
                className="x-input"
                placeholder="Nguyễn Văn A"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="x-field">
              <label htmlFor="contact-info">Email / số điện thoại</label>
              <input
                id="contact-info"
                type="text"
                className="x-input"
                placeholder="email@example.com hoặc 09xx..."
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
            </div>

            <div className="x-field">
              <label htmlFor="contact-msg">Lời nhắn của bạn</label>
              <textarea
                id="contact-msg"
                className="x-textarea"
                placeholder="Chào Trường Sinh, mình muốn trao đổi về..."
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="x-btn x-btn-red" style={{ width: '100%' }}>
              <Send size={16} /> Gửi qua Email
            </button>

            {submittedMailto && (
              <div className="x-form-status is-ok" role="status">
                Đã mở ứng dụng email để gửi tới <strong>{profile.email}</strong>. Nếu trình gửi
                mail chưa tự mở, bạn có thể{' '}
                <a href={submittedMailto} style={{ textDecoration: 'underline', fontWeight: 700 }}>
                  nhấn vào đây
                </a>
                .
              </div>
            )}
          </form>

          {/* Right: 4 Connect Cards strictly from CV */}
          <div>
            <h3 className="x-connect-head">— Kết nối với mình</h3>
            <div className="x-connect-list">
              <a href={`mailto:${profile.email}`} className="x-connect-card">
                <span className="x-connect-icon bg-yellow">
                  <Mail size={20} />
                </span>
                <div>
                  <div className="x-connect-label">Email</div>
                  <div className="x-connect-val">{profile.email}</div>
                </div>
              </a>

              <a href={profile.phoneHref} className="x-connect-card">
                <span className="x-connect-icon bg-pink">
                  <Phone size={20} />
                </span>
                <div>
                  <div className="x-connect-label">Điện thoại</div>
                  <div className="x-connect-val">{profile.phoneDisplay}</div>
                </div>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="x-connect-card"
              >
                <span className="x-connect-icon bg-blue">
                  <TechLogo name="GitHub" size={20} />
                </span>
                <div>
                  <div className="x-connect-label">GitHub</div>
                  <div className="x-connect-val">{profile.githubDisplay}</div>
                </div>
              </a>

              <div className="x-connect-card">
                <span className="x-connect-icon bg-green">
                  <MapPin size={20} />
                </span>
                <div>
                  <div className="x-connect-label">Vị trí</div>
                  <div className="x-connect-val">{profile.locationFull}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
