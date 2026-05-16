import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { profile, sectionLinks, socials } from "../data/portfolio";

function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-shell">
          <NavLink className="brand" to="/">
            <span className="brand-badge">PP</span>
            <div className="brand-copy">
              <strong>{profile.brandName}</strong>
              <span>{profile.summaryHeadline}</span>
            </div>
          </NavLink>

          <nav className={`nav-links ${mobileOpen ? "show" : ""}`}>
            {sectionLinks.map((link) => (
              <a key={link.id} href={`/#${link.id}`} onClick={() => setMobileOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <NavLink className="outline-btn desktop-only" to="/projects">
              Live Demos
            </NavLink>
            <a className="nav-cta desktop-only" href={profile.resumeFile} download>
              Resume PDF
            </a>
            <button
              className="mobile-menu"
              onClick={() => setMobileOpen((value) => !value)}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-shell">
          <div className="footer-intro">
            <p className="eyebrow">Portfolio identity</p>
            <h3>{profile.name}</h3>
            <p className="section-sub">{profile.subtitle}</p>
          </div>

          <div className="footer-right">
            <div className="social-row">
              {socials.map((social) => (
                <a className="social-chip" key={social.name} href={social.href} target="_blank" rel="noreferrer">
                  <img src={social.icon} alt={`${social.name} logo`} width="18" height="18" />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
            <div className="footer-contact">
              <a href={profile.emailHref}>{profile.email}</a>
              <a href={profile.phoneHref}>{profile.phone}</a>
              <span>{profile.company}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
