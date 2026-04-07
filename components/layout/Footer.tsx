import Image from "next/image";
import { footerBrand, footerCompany, footerNewsletter, footerProductsLinks, footerAboutLinks, footerSocialLinks, footerCopyright } from "@/lib/constants/footer";

export default function Footer() {
  return (
    <footer
      className="site-footer"
      style={{ background: "#d8e8cf", color: "#1f2937" }}
    >
      <div className="footer-newsletter" style={{ background: "#74a942", color: "#ffffff" }}>
        <div className="container-custom footer-newsletter-inner">
          <p className="footer-newsletter-text">{footerNewsletter.text}</p>

          <form
            className="footer-newsletter-form"
            action="#"
            method="post"
            style={{
              background: "#ffffff",
              borderRadius: 999,
              padding: 2,
              gap: 0,
              height: 34,
              alignItems: "center",
            }}
          >
            <input
              type="email"
              placeholder={footerNewsletter.inputPlaceholder}
              aria-label="Email Address"
              style={{
                flex: 1,
                width: "auto",
                border: 0,
                background: "transparent",
                color: "#9ca3af",
                borderRadius: 999,
                padding: "0.4rem 0.85rem",
                fontSize: 13,
                lineHeight: 1,
                outline: "none",
              }}
            />
            <button
              type="button"
              aria-label={footerNewsletter.buttonAriaLabel}
              style={{
                width: 28,
                height: 28,
                borderRadius: 999,
                border: 0,
                background: "#f7941d",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <span style={{ fontWeight: 900, fontSize: 14, lineHeight: 1 }}>›</span>
            </button>
          </form>
        </div>
      </div>

      <div className="footer-main">
        <div className="container-custom footer-main-inner">
          <div className="footer-col footer-col--brand">
            <Image
              src={footerBrand.logoSrc}
              alt={footerBrand.logoAlt}
              width={86}
              height={86}
              sizes="86px"
              className="footer-brand-logo"
            />
            <p className="footer-brand-tagline">{footerBrand.tagline}</p>
          </div>

          <div className="footer-col footer-col--products">
            <h3 className="footer-col-title">OUR PRODUCTS</h3>
            <ul className="footer-links">
              {footerProductsLinks.map((label) => (
                <li key={label}>
                  <a href="#">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col--about">
            <h3 className="footer-col-title">ABOUT</h3>
            <ul className="footer-links">
              {footerAboutLinks.map((label) => (
                <li key={label}>
                  <a href="#">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col--company">
            <h3 className="footer-col-title">{footerCompany.title}</h3>
            <p className="footer-company-desc">{footerCompany.description}</p>
            <div className="footer-contact-grid">
              <div>
                <div className="footer-contact-label">Headquarter</div>
                <div className="footer-contact-value">{footerCompany.address}</div>
              </div>
              <div>
                <div className="footer-contact-label">Email</div>
                <div className="footer-contact-value">{footerCompany.email}</div>
              </div>
              <div>
                <div className="footer-contact-label">Phone</div>
                <div className="footer-contact-value">{footerCompany.phone}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-social" style={{ display: "flex", justifyContent: "center", gap: "1.1rem", marginTop: "1.5rem" }}>
          {footerSocialLinks.map((s) => (
            <a key={s.id} href={s.href} className="footer-social-link" aria-label={s.id}>
              <i className={s.iconClass} aria-hidden />
            </a>
          ))}
        </div>
        <div className="footer-copyright">{footerCopyright}</div>
      </div>
    </footer>
  );
}
