import { SITE_CONFIG } from "@/config/site";

export default function Contact() {
  return (
    <section className="section-contact" id="contact" aria-labelledby="contact-heading">
      <div className="container-lg">
        <p className="section-eyebrow">Get in touch</p>
        <h2 className="section-heading" id="contact-heading">
          Building AI agents in production? Let&rsquo;s talk.
        </h2>
        <p className="section-intro">
          If your team is dealing with agent failures that are difficult to diagnose or reproduce,
          we&rsquo;d love to understand your current debugging and testing workflows.
        </p>

        <div className="contact-cta-wrapper">
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="btn-primary btn-large contact-main-btn"
            id="contact-email-btn"
            aria-label={`Send an email to ${SITE_CONFIG.contactEmail}`}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="16" height="12" rx="2" />
              <path d="M2 7l8 5 8-5" />
            </svg>
            Email {SITE_CONFIG.contactEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
