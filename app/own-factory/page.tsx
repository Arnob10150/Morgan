import type { Metadata } from "next";
import Image from "next/image";
import Certifications from "../components/Certifications";
import ContactCta from "../components/ContactCta";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "Our Factory - Morgan Design",
  description: "View Morgan Design BD factory and company profiles covering production systems, capabilities and quality policy.",
};

export default function FactoryPage() {
  return (
    <>
      <PageHero eyebrow="Own Factory" title="The Ways to Keep Business Growing" intro="Explore our factory capabilities, production systems and company policies through our detailed corporate and factory profiles." image="/images/live/home/supply.jpg" video="/videos/heroes/factory.mp4" />
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="factory-image-stack">
                <Image src="/images/live/home/trusted.jpg" alt="Morgan Design manufacturing network" width={1000} height={800} className="factory-image-main" />
                <div className="factory-capacity-card"><strong>2+</strong><span>Own factories</span></div>
              </div>
            </div>
            <div className="col-lg-6 ps-lg-5" data-aos="fade-left">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Production at a Glance</h6>
              <h2 className="font-heading display-5 mb-4">
                Are you interested to know details about our factory, production system and company policy at a glance? Please have a look at the provided pdf file.
              </h2>
              <p className="text-secondary lead fw-light mb-4">Our factory profile introduces the production system, policies and capabilities available through Morgan Design and Best Dress Wear Ltd.</p>
              <p className="text-secondary fw-light mb-5">The operation is focused on export-oriented knit garments for men, women and children, supported by fashion-development services, responsible workplace practices and a quality policy built around price, quality, service and on-time delivery.</p>
              <div className="d-flex flex-wrap gap-3">
                <a href="https://morgandesignbd.com/public/files/BEST%20DRESS_WEAR_LTD_PROFILE_UPDATE%202020.pdf" target="_blank" rel="noreferrer" className="btn btn-accent-solid">View Factory Profile <i className="bi bi-file-earmark-pdf ms-2" /></a>
                <a href="https://www.morgandesignbd.com/public/files/MORGAN-DESIGN-COMPANY-PROFILE-2022.pdf" target="_blank" rel="noreferrer" className="btn btn-premium border border-dark">Company Profile</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-padding bg-dark-premium text-white">
        <div className="container">
          <div className="row mb-5" data-aos="fade-up"><div className="col-lg-8"><h6 className="text-accent text-uppercase letter-spacing-2 mb-3">Core Capability</h6><h2 className="font-heading display-4 text-white">Export-ready production,<br />from fabric to finishing.</h2></div></div>
          <div className="row g-4">
            {[
              ["bi-person-standing-dress", "Product Range", "T-shirts, polo shirts, tank tops, trousers, sweatshirts, pullovers, shorts and buyer-specific knitted or woven items."],
              ["bi-grid", "Fabric Capability", "Single jersey, pique, interlock, rib, fleece, viscose blends, cotton-spandex, twill, poplin and canvas."],
              ["bi-palette", "Finishing Options", "Print, embroidery, cut-and-sew, pigment wash, acid wash, spray wash and buyer-developed finishes."],
              ["bi-shield-check", "Quality Policy", "Customer satisfaction, on-time shipment, reduced rework, supplier evaluation and continual quality-system improvement."],
            ].map(([icon, title, text], index) => (
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={index * 80} key={title}><article className="factory-capability"><i className={`bi ${icon}`} /><h3>{title}</h3><p>{text}</p></article></div>
            ))}
          </div>
        </div>
      </section>
      <Certifications />
      <ContactCta />
    </>
  );
}
