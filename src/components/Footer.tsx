import { PORTFOLIO_DATA } from '../data/portfolio';

export function Footer() {
  const { profile } = PORTFOLIO_DATA;

  return (
    <footer className="x-footer">
      <div className="x-wrap">
        <div className="x-footer-top">
          <a href="#trang-chu" className="x-brand x-footer-brand">
            <span className="x-brand-name">{profile.shortName}</span>
            <span className="x-brand-sub">PORTFOLIO</span>
          </a>

          <nav className="x-footer-nav" aria-label="Điều hướng chân trang">
            <a href="#trang-chu">Trang chủ</a>
            <a href="#gioi-thieu">Giới thiệu</a>
            <a href="#du-an">Dự án</a>
            <a href="#lien-he">Liên hệ</a>
          </nav>
        </div>

        <div className="x-footer-watermark" aria-hidden="true">
          {profile.fullName}
        </div>

        <div className="x-footer-bottom">
          © 2026 {profile.fullName} · {profile.roleTitle}
        </div>
      </div>
    </footer>
  );
}
