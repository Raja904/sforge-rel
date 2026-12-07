import Image from "next/image";
import lightWordmark from "../../light text logo without background.png";
import { SITE_CONFIG } from "@/config/site";

const CURRENT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container-lg site-footer__inner">
        <div className="site-footer__brand-col">
          <a href="#top" className="site-footer__logo-link" aria-label={`${SITE_CONFIG.name} — top`}>
            <Image
              src={lightWordmark}
              alt={`${SITE_CONFIG.name} logo`}
              className="site-footer__logo-img"
              style={{ width: "148px", height: "auto", maxWidth: "148px" }}
            />
          </a>
          <p className="site-footer__tagline">
            Investigating failures and building more reliable AI agents.
          </p>
        </div>

        <div className="site-footer__nav-col">
          <nav className="site-footer__links" aria-label="Footer navigation">
            <a href="#problem">Problem</a>
            <a href="#approach">Approach</a>
            <a href="#about">About</a>
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} id="footer-contact-link">Contact</a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Achal AI on LinkedIn (opens in a new tab)"
              id="footer-linkedin-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.1 18.7H5.16V9.24H8.1v9.46ZM6.63 7.95a1.7 1.7 0 1 1 .02-3.4 1.7 1.7 0 0 1-.02 3.4Zm12.07 10.75h-2.94v-4.6c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.68H9.49V9.24h2.82v1.29h.04c.39-.74 1.35-1.52 2.78-1.52 2.98 0 3.57 1.96 3.57 4.51v5.18Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </nav>
          <p className="site-footer__copy">
            &copy; {CURRENT_YEAR} {SITE_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
