import Image from "next/image";
import Certifications from "./components/Certifications";
import ContactCta from "./components/ContactCta";
import { products, simpleSteps } from "./content";

const advantages = ["A Team of Professionals", "Exclusive Products", "Reasonable Cost", "On-time Delivery"];

export default function Home() {
  return (
    <>
      <header className="hero-section" id="home">
        <div className="hero-media" aria-hidden="true">
          <video className="hero-background-video" autoPlay muted loop playsInline preload="metadata" poster="/images/live/home/supply.jpg">
            <source src="/videos/garment-production.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-overlay" />
        <div className="container h-100 position-relative z-1">
          <div className="row h-100 align-items-center">
            <div className="col-lg-10">
              <div className="hero-eyebrow text-accent text-uppercase letter-spacing-2 mb-3 fw-medium" data-aos="fade-up" data-aos-delay="200">
                <span className="eyebrow-rule" aria-hidden="true" />Apparel &amp; Fashion
              </div>
              <h1 className="hero-title text-white mb-4" data-aos="fade-up" data-aos-delay="400">
                Apparel Sourcing, Manufacturing &amp; Production<br />
                <span className="fw-light">Management Company in Bangladesh</span>
              </h1>
              <p className="lead text-white-50 fw-light mb-5 max-w-600" data-aos="fade-up" data-aos-delay="500">
                Product Sourcing, Product Development, Manufacturing &amp; logistic support
              </p>
              <div className="d-flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="600">
                <a href="/contact-us" className="btn btn-accent-solid d-inline-flex align-items-center gap-2" data-sound="tap">
                  Get a Quote <i className="bi bi-arrow-up-right cta-icon" aria-hidden="true" />
                </a>
                <a href="/products" className="btn btn-premium btn-premium-light d-inline-flex align-items-center gap-2" data-sound="tap">
                  Explore Products <i className="bi bi-grid cta-icon" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <a href="#welcome" className="hero-scroll-cue text-white text-decoration-none" aria-label="Scroll to welcome section" data-sound="tap">
          <span>Scroll to discover</span><i className="bi bi-arrow-down" aria-hidden="true" />
        </a>
      </header>

      <div className="capability-marquee" aria-label="Morgan Design capabilities">
        <div className="capability-marquee-track">
          {[0, 1].map((group) => (
            <div className="capability-marquee-group" aria-hidden={group === 1} key={group}>
              {[["bi-search", "Product Sourcing"], ["bi-pencil-square", "Product Development"], ["bi-gear", "Manufacturing"], ["bi-globe2", "Logistic Support"]].map(([icon, label]) => (
                <span key={label}><i className={`bi ${icon}`} aria-hidden="true" />{label}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section-padding bg-light-premium" id="welcome">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="position-relative about-image-stage tilt-3d">
                <Image src="/images/live/about/hero.jpg" alt="Morgan Design apparel showroom" width={1097} height={754} className="img-fluid w-100 shadow-premium content-feature-image" priority />
                <div className="floating-stats bg-white p-4 shadow-premium border-start border-4 border-accent">
                  <strong className="font-heading display-6 text-primary">20+</strong>
                  <span className="d-block text-uppercase letter-spacing-1 text-secondary small">Years of experience</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 ps-lg-5" data-aos="fade-left">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Welcome to Morgan Design</h6>
              <h2 className="font-heading display-5 mb-4">
                The Product Sourcing, Product Development, Manufacturing &amp; logistic support provider
              </h2>
              <p className="text-secondary lead fw-light mb-4">
                Morgan Design is a well-reported Readymade garment sourcing and apparel buying agent. We work with a network of our own and partner factories. We are a global sourcing and products development partner for businesses in need of creating and manufacturing innovative and exclusive products.
              </p>
              <p className="text-secondary fw-light mb-4">
                Based on customer requirements we supply them with the new trend products. Our QC team inspection the product&rsquo;s entire journey and gather all kinds of samples-based information on customers&rsquo; requirements. As a logistical support provider, we distribute the final products to customers without any damage.
              </p>
              <div className="advantage-list mb-5">
                {advantages.map((item) => <span key={item}><i className="bi bi-check2-circle" aria-hidden="true" />{item}</span>)}
              </div>
              <a href="/about-us" className="link-arrow text-primary text-decoration-none text-uppercase letter-spacing-2 fw-medium" data-sound="tap">
                Know More <i className="bi bi-arrow-right ms-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-premium text-white" id="products">
        <div className="container">
          <div className="row mb-5 pb-3 align-items-end" data-aos="fade-up">
            <div className="col-lg-7">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Our Products</h6>
              <h2 className="font-heading display-4 mb-0 text-white">
                The Finest Products from fully compliant partner factories with Competitive Prices and Internationally Certified.
              </h2>
            </div>
            <div className="col-lg-5 mt-4 mt-lg-0">
              <p className="text-white-50 lead fw-light mb-0">Don&rsquo;t hesitate, contact us for better help and services.</p>
            </div>
          </div>
          <div className="row g-4">
            {products.map((product, index) => (
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={index * 100} key={product.slug}>
                <a href={`/products/${product.slug}`} className="home-product-card" data-sound="tap">
                  <Image src={product.image} alt={`${product.name} products`} fill sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 25vw" className="home-product-image" />
                  <span className="home-product-overlay" aria-hidden="true" />
                  <span className="home-product-content">
                    <i className={`bi ${product.icon}`} aria-hidden="true" />
                    <strong>{product.name}</strong>
                    <small>{product.tagline}</small>
                    <span className="home-product-arrow"><i className="bi bi-arrow-up-right" /></span>
                  </span>
                </a>
              </div>
            ))}
          </div>
          <div className="text-center mt-5" data-aos="fade-up">
            <a href="/products" className="btn btn-premium btn-premium-light">View All Products</a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 pe-lg-5" data-aos="fade-right">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">What makes us difference</h6>
              <h2 className="font-heading display-5 mb-4">
                We supply Ecofriendly, fashionable and sustainable products, that meet your needs
              </h2>
              <p className="text-secondary lead fw-light mb-4">
                Customer satisfaction is key to the success of our business. We are running this business ethically. Competitors are present in every business. What makes us different from others is our products. Our products are eco-friendly, fashionable, and sustainable.
              </p>
              <p className="text-secondary fw-light mb-5">
                It&rsquo;s our responsibility to protect the environment. That&rsquo;s why our products are eco-friendly. Fashion changes with the changing lifestyle. Our merchandising team is always ready to meet the customer&rsquo;s new fashionable product needs. The quality of fabric matters for sustainable products. We never compromise with quality.
              </p>
              <div className="premium-progress-list">
                <div><span><strong>Textile</strong><em>90%</em></span><div><i style={{ width: "90%" }} /></div></div>
                <div><span><strong>Manufacture</strong><em>80%</em></span><div><i style={{ width: "80%" }} /></div></div>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <Image src="/images/live/about/quality-wide.jpg" alt="Morgan Design quality assurance" width={2000} height={1333} className="img-fluid w-100 shadow-premium content-feature-image" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light-premium atelier-feature" id="process">
        <Image src="/images/live/home/steps.jpg" alt="" fill sizes="100vw" className="atelier-feature-image" />
        <div className="atelier-feature-overlay" aria-hidden="true" />
        <div className="container position-relative z-1">
          <div className="row align-items-end mb-5" data-aos="fade-up">
            <div className="col-lg-7">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Working Procedures</h6>
              <h2 className="font-heading display-4 text-white mb-0">Simple Steps We Follow</h2>
            </div>
          </div>
          <div className="row g-4">
            {simpleSteps.map((step, index) => (
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={index * 80} key={step.title}>
                <article className="process-preview-card">
                  <span>0{index + 1}</span><i className={`bi ${step.icon}`} aria-hidden="true" />
                  <h3>{step.title}</h3><p>{step.text}</p>
                </article>
              </div>
            ))}
          </div>
          <div className="mt-5" data-aos="fade-up"><a href="/our-process" className="btn btn-accent-solid">Explore Our Complete Process</a></div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container">
          <div className="row g-4">
            {[
              ["bi-search", "Apparel Sourcing", "As a sourcing company in Bangladesh, the team of Morgan Design are dedicated to keep promises of quality-products."],
              ["bi-scissors", "Fabric Products and Accessories", "We relate to some of the industry tech giants who produce highly quality fabric products and accessories."],
              ["bi-truck", "Logistic Supports", "Our team of experts are always ready to provide all kinds of industry related services whatever you need to grow."],
            ].map(([icon, title, text], index) => (
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay={index * 100} key={title}>
                <article className="service-card-modern p-5 h-100 service-light-card">
                  <span className="service-number">0{index + 1}</span><div className="service-icon-modern mb-4 text-accent"><i className={`bi ${icon} display-5`} /></div>
                  <h3 className="font-heading mb-3 fs-4">{title}</h3><p className="text-secondary fw-light mb-0">{text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Certifications />
      <ContactCta />
    </>
  );
}
