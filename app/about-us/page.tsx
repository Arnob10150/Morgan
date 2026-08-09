import type { Metadata } from "next";
import Image from "next/image";
import Certifications from "../components/Certifications";
import ContactCta from "../components/ContactCta";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "About Us | Morgan Design BD",
  description: "Learn about Morgan Design BD, a global apparel sourcing and product-development partner in Bangladesh.",
};

const services = [
  ["bi-search", "Product Sourcing", "We source functional and decorative textile products through a trusted network of local industries."],
  ["bi-pencil-square", "Product Development", "Our teams develop fabrics and finished products around buyer specifications, price targets and brand requirements."],
  ["bi-gear", "Manufacturing", "We coordinate quality knit, woven, sweater and home-textile manufacturing through our own and partner factories."],
  ["bi-truck", "Logistic Support", "We manage documentation and delivery so approved products reach international customers safely and on time."],
];

const reasons = [
  "Sourcing the finest products",
  "Competitive pricing",
  "Absolute honesty and integrity",
  "Quality assurance and inspection",
  "Communication and coordination",
  "On-time delivery and tracking",
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Who We Are" title="About Morgan Design" intro="A fast-growing textile and apparel sourcing company connecting global buyers with capable industries across Bangladesh." image="/images/live/about/hero.jpg" video="/videos/heroes/about.mp4" />

      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="editorial-image-pair">
                <Image src="/images/live/about/quality-wide.jpg" alt="Morgan Design apparel product development" width={2000} height={1333} className="editorial-image-main" />
                <Image src="/images/live/about/quality.jpg" alt="Morgan Design showroom and sample library" width={475} height={624} className="editorial-image-accent" />
              </div>
            </div>
            <div className="col-lg-6 ps-lg-5" data-aos="fade-left">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Global Apparel Partner</h6>
              <h2 className="font-heading display-5 mb-4">Bridging buyers and factories with confidence.</h2>
              <p className="text-secondary lead fw-light mb-4">We are a global sourcing and product-development partner for businesses creating innovative, exclusive products at reasonable cost.</p>
              <p className="text-secondary fw-light mb-4">As a trader and buying agent, we work as the bridge between buyers and factories. Our goal is to satisfy customers with fashionable, high-quality products while our QC team gathers and manages valuable information throughout each programme.</p>
              <ul className="premium-check-list">
                <li>Fast-growing textile and apparel sourcing company in Bangladesh.</li>
                <li>Connected with local industries to meet buyer demand.</li>
                <li>An RMG solution provider focused on making business easier.</li>
              </ul>
              <div className="d-flex flex-wrap gap-3 mt-5">
                <a href="https://www.morgandesignbd.com/public/files/MORGAN-DESIGN-COMPANY-PROFILE-2022.pdf" target="_blank" rel="noreferrer" className="btn btn-primary btn-premium btn-premium-dark">Company Profile</a>
                <a href="/contact-us" className="btn btn-premium border border-dark">Contact Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-premium text-white">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Services</h6>
            <h2 className="font-heading display-4 text-white">Your needs. Our responsibility.</h2>
          </div>
          <div className="row g-4">
            {services.map(([icon, title, text], index) => (
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={index * 80} key={title}>
                <article className="service-card-modern p-4 h-100">
                  <span className="service-number">0{index + 1}</span><div className="service-icon-modern mb-4 text-accent"><i className={`bi ${icon} display-5`} /></div>
                  <h3 className="font-heading fs-4 mb-3">{title}</h3><p className="text-white-50 fw-light mb-0">{text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-light-premium">
        <div className="container">
          <div className="row g-4 text-center mb-5 pb-4">
            {[["20", "+", "Years of Experience"], ["100", "+", "Textile Product Types"], ["17", "+", "Associated Factories"], ["2", "+", "Own Factories"]].map(([number, suffix, label], index) => (
              <div className="col-md-3 col-6" data-aos="fade-up" data-aos-delay={index * 80} key={label}>
                <div className="about-stat"><strong><span data-counter={number}>{number}</span><em>{suffix}</em></strong><span>{label}</span></div>
              </div>
            ))}
          </div>
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <Image src="/images/live/about/team-portrait.jpg" alt="Morgan Design sourcing and production expertise" width={1769} height={2654} className="img-fluid w-100 shadow-premium content-feature-image" />
            </div>
            <div className="col-lg-6 ps-lg-5" data-aos="fade-left">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Why Choose Us</h6>
              <h2 className="font-heading display-5 mb-4">Built for dependable partnerships.</h2>
              <div className="reason-grid">{reasons.map((reason) => <span key={reason}><i className="bi bi-check2" />{reason}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      <Certifications />
      <ContactCta />
    </>
  );
}
