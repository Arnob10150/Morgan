import type { Metadata } from "next";
import Image from "next/image";
import Certifications from "../components/Certifications";
import ContactCta from "../components/ContactCta";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "About Us - Morgan Design BD",
  description: "Learn about Morgan Design BD, a global apparel sourcing and product-development partner in Bangladesh.",
};

const services = [
  ["bi-search", "Product sourcing", "Sourcing worldwide various ranges of functional as well as decorative products mainly used in decorating home and office."],
  ["bi-pencil-square", "Product development", "We are associated with the most renowned knitting manufacturer to ensure the best Knit Fabric for quality products."],
  ["bi-gear", "Manufacturing", "We export all kinds of quality woven products including plain-weave fabric, Twill-weave fabric and Satin-weave fabric."],
  ["bi-truck", "Logistic support", "We export all kinds of quality sweater products for Kids, Men’s, and Women’s for any weather with competitive prices."],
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
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">WHO WE ARE?</h6>
              <h2 className="font-heading display-5 mb-4">Global apparels sourcing and products development partner</h2>
              <p className="text-secondary lead fw-light mb-4">We are a global sourcing and products development partner for businesses in need of creating and manufacturing innovative and exclusive products with a reasonable cost.</p>
              <p className="text-secondary fw-light mb-4">We are a trader, and work like a bridge between Buyers and the Factories. Our main goal is to satisfy our customers with fashionable and high-quality products. Our QC team gathers all kinds of valuable information and manages them properly.</p>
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
            <h2 className="font-heading display-4 text-white">Your Needs our Responsibility</h2>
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
            {[["20", "+", "Years Of Working Experience"], ["100", "+", "Different kinds of textile products"], ["17", "+", "Associated Factories"], ["2", "+", "Own Factory"]].map(([number, suffix, label], index) => (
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
              <h2 className="font-heading display-5 mb-4">The reasons why you can choose us</h2>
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
