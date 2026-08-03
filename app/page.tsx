import Image from "next/image";
import ClientEffects from "./ClientEffects";
import AIChatWidget from "./AIChatWidget";

const services = [
  {
    icon: "search",
    title: "Apparel Sourcing",
    text: "Strategic sourcing of high-quality fabrics, trims, and manufacturing partners to meet your brand's specific requirements.",
  },
  {
    icon: "scissors",
    title: "Product Development",
    text: "Transforming sketches into production-ready tech packs and samples with precise pattern making and fit approvals.",
    active: true,
  },
  {
    icon: "boxes",
    title: "Manufacturing",
    text: "Overseeing large-scale garment production with strict adherence to timelines and international compliance standards.",
  },
  {
    icon: "patch-check",
    title: "Quality Control",
    text: "Rigorous inline and final inspections ensuring every piece meets uncompromising international quality benchmarks.",
  },
  {
    icon: "globe2",
    title: "Global Logistics",
    text: "Seamless supply chain management, freight forwarding, and timely delivery to distribution centers worldwide.",
  },
];

const products = [
  {
    image: "/images/product-woven-denim.png",
    title: "Woven & Denim",
    subtitle: "High-End Fashion",
  },
  {
    image: "/images/product-knitwear.jpg",
    title: "Knitwear Collection",
    subtitle: "Premium Apparel",
  },
  {
    image: "/images/product-textile.jpg",
    title: "Textile Materials",
    subtitle: "Fabric Sourcing",
  },
  {
    image: "/images/gallery-materials.jpg",
    title: "Sustainable Fabrics",
    subtitle: "Eco-Conscious Sourcing",
  },
  {
    image: "/images/gallery-production.jpg",
    title: "Garment Manufacturing",
    subtitle: "Precision Craftsmanship",
  },
  {
    image: "/images/about-textile.jpg",
    title: "Pattern & Design",
    subtitle: "Tech Pack Development",
  },
];

const stats = [
  ["15", "+", "Years Experience", "In global apparel supply chain"],
  ["100", "%", "Quality Assurance", "AQL standard compliance"],
  ["50", "+", "Professional Team", "Merchandisers & QA experts"],
  ["24", "/7", "Global Support", "Dedicated client communication"],
];

export default function Home() {
  return (
    <>
      <ClientEffects />
      <AIChatWidget />

      <nav className="navbar navbar-expand-lg fixed-top" id="mainNav">
        <div className="container-fluid px-lg-5">
          <a className="navbar-brand font-heading text-white letter-spacing-2" href="#home" data-aos="fade-down" data-sound="tap">
            MORGAN <span className="fw-semibold text-accent">DESIGN BD</span>
          </a>
          <button
            className="navbar-toggler border-0 shadow-none text-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarResponsive"
            aria-controls="navbarResponsive"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="bi bi-list fs-1" />
          </button>
          <div className="collapse navbar-collapse" id="navbarResponsive">
            <ul className="navbar-nav ms-auto py-4 py-lg-0" data-aos="fade-down" data-aos-delay="100">
              {[
                ["home", "Home"],
                ["about", "About"],
                ["services", "Services"],
                ["products", "Products"],
                ["gallery", "Gallery"],
                ["contact", "Contact"],
              ].map(([id, label]) => (
                <li className="nav-item" key={id}>
                  <a className="nav-link" href={`#${id}`} data-sound="tap">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <header
        className="hero-section"
        id="home"
      >
        <div
          className="hero-media"
          style={{ backgroundImage: "url('/images/hero-apparel.jpg')" }}
          aria-hidden="true"
        />
        <div className="hero-overlay" />
        <div className="container h-100 position-relative z-1">
          <div className="row h-100 align-items-center">
            <div className="col-lg-10">
              <div className="hero-eyebrow text-accent text-uppercase letter-spacing-2 mb-3 fw-medium" data-aos="fade-up" data-aos-delay="200">
                <span className="eyebrow-rule" aria-hidden="true" />
                Global Fashion &amp; Textile Manufacturing
              </div>
              <h1 className="hero-title text-white mb-4" data-aos="fade-up" data-aos-delay="400">
                <span className="visually-hidden">Elevating Global Apparel Standards.</span>
                <span className="hero-title-typed" aria-hidden="true">
                  <span className="hero-typed-line hero-typed-line-1" />
                  <br />
                  <span className="hero-typed-line hero-typed-line-2 fw-light" />
                </span>
              </h1>
              <p className="lead text-white-50 fw-light mb-5 max-w-600" data-aos="fade-up" data-aos-delay="500">
                Delivering world-class garment sourcing, product development, and manufacturing excellence from Bangladesh to the world.
              </p>
              <div className="d-flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="600">
                <a href="#contact" className="btn btn-accent-solid d-inline-flex align-items-center gap-2" data-sound="tap">
                  Contact Us <i className="bi bi-arrow-up-right cta-icon" aria-hidden="true" />
                </a>
                <a href="#services" className="btn btn-premium btn-premium-light d-inline-flex align-items-center gap-2" data-sound="tap">
                  Our Services <i className="bi bi-grid cta-icon" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <a href="#about" className="hero-scroll-cue text-white text-decoration-none" aria-label="Scroll to our story" data-sound="tap">
          <span>Scroll to discover</span>
          <i className="bi bi-arrow-down" aria-hidden="true" />
        </a>
      </header>

      <div className="capability-marquee" aria-label="Morgan Design capabilities" data-aos="fade-up">
        <div className="capability-marquee-track">
          {[0, 1].map((group) => (
            <div className="capability-marquee-group" aria-hidden={group === 1} key={group}>
              {[
                ["bi-stars", "Creative Development"],
                ["bi-rulers", "Precision Manufacturing"],
                ["bi-leaf", "Responsible Sourcing"],
                ["bi-globe2", "Global Logistics"],
              ].map(([icon, label]) => (
                <span key={label}><i className={`bi ${icon}`} aria-hidden="true" />{label}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section-padding bg-light-premium" id="about">
        <div className="container">
          <div className="row align-items-center g-0">
            <div className="col-lg-5 pe-lg-5 mb-5 mb-lg-0" data-aos="fade-right">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Our Story</h6>
              <h2 className="font-heading display-5 mb-4">A Heritage of <br />Textile Excellence.</h2>
              <p className="text-secondary mb-4 lead fw-light">
                Morgan Design BD stands at the forefront of the global fashion supply chain, combining decades of manufacturing expertise with innovative product development.
              </p>
              <p className="text-secondary mb-5 fw-light">
                We are a trusted B2B partner for international fashion brands, offering end-to-end apparel sourcing, rigorous quality control, and seamless logistics. Our commitment to sustainable practices and unparalleled craftsmanship ensures your brand&apos;s vision is brought to life flawlessly.
              </p>
              <a href="#services" className="link-arrow text-primary text-decoration-none text-uppercase letter-spacing-2 fw-medium" data-sound="tap">
                Explore Our Capabilities <i className="bi bi-arrow-right ms-2" />
              </a>
            </div>
            <div className="col-lg-7" data-aos="fade-left">
              <div className="position-relative about-image-stage tilt-3d">
                <img
                  src="/images/about-textile.jpg"
                  alt="Textile Design Process"
                  className="img-fluid w-100 shadow-premium"
                  style={{ objectFit: "cover", height: 600, borderRadius: 4 }}
                />
                <div className="floating-stats bg-white p-5 shadow-premium border-start border-4 border-accent">
                  <h3 className="font-heading text-primary mb-2">Uncompromising<br />Quality</h3>
                  <p className="mb-0 text-uppercase letter-spacing-1 text-secondary small">Global Export Standards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-premium text-white" id="services">
        <div className="container">
          <div className="row mb-5 pb-4 align-items-end" data-aos="fade-up">
            <div className="col-lg-6">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Our Expertise</h6>
              <h2 className="font-heading display-4 mb-0 text-white">Comprehensive<br />Solutions.</h2>
            </div>
            <div className="col-lg-6 text-lg-end mt-4 mt-lg-0">
              <p className="text-white-50 lead fw-light mb-0 max-w-500 ms-auto">
                From concept to delivery, we provide an integrated suite of services for fashion brands worldwide.
              </p>
            </div>
          </div>
          <div className="row g-4 justify-content-center">
            {services.map((service, index) => (
              <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={(index + 1) * 100} key={service.title}>
                <div className={`service-card-modern p-5 h-100${service.active ? " service-active" : ""}`}>
                  <span className="service-number" aria-hidden="true">0{index + 1}</span>
                  <div className="service-icon-modern mb-4 text-accent">
                    <i className={`bi bi-${service.icon} display-5`} aria-hidden="true" />
                  </div>
                  <h4 className="font-heading mb-3 fs-4">{service.title}</h4>
                  <p className="text-white-50 fw-light mb-0">{service.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" id="products">
        <div className="container-fluid px-0">
          <div className="container mb-5 pb-3">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end" data-aos="fade-up">
              <div>
                <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Our Outputs</h6>
                <h2 className="font-heading display-4 mb-0">Premium Products.</h2>
              </div>
            </div>
          </div>
          <div className="row g-0 product-grid">
            {products.map((product, index) => (
              <div className="col-md-6 col-lg-4" key={product.title}>
                <div
                  role="button"
                  tabIndex={0}
                  className="product-gallery-item position-relative overflow-hidden w-100 border-0 p-0"
                  data-lightbox-src={product.image}
                  data-lightbox-title={product.title}
                  data-lightbox-subtitle={product.subtitle}
                  data-lightbox-interactive="true"
                  data-sound="open"
                  aria-label={`Open ${product.title} image`}
                >
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
                    className="product-img"
                    loading="eager"
                  />
                  <div className="product-overlay d-flex flex-column justify-content-end p-5 text-center">
                    <div className="product-content">
                      <h3 className="text-white font-heading fw-light mb-2 fs-4">{product.title}</h3>
                      <p className="text-accent mb-0 fw-medium text-uppercase letter-spacing-1 small">{product.subtitle}</p>
                      <span className="product-view-icon" aria-hidden="true"><i className="bi bi-arrow-up-right" /></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="scroll-pin">
        <div className="scroll-pin-sticky">
          <section className="atelier-feature" aria-labelledby="atelier-title">
            <Image
              src="/images/morgan-atelier-editorial.png"
              alt="A textile specialist carefully inspecting premium navy fabric in a modern atelier"
              fill
              sizes="100vw"
              className="atelier-feature-image"
            />
            <div className="atelier-feature-overlay" aria-hidden="true" />
            <div className="container position-relative z-1">
              <div className="row min-vh-75 align-items-center atelier-stage-grid">
                <div className="col-lg-6 py-5 atelier-stage atelier-stage-1">
                  <div className="section-kicker text-accent text-uppercase letter-spacing-2 mb-4">
                    <i className="bi bi-stars" aria-hidden="true" /> Made with intention
                  </div>
                  <h2 className="atelier-title text-white font-heading display-4 mb-4" id="atelier-title">
                    Craft in every thread.<br /><span>Precision at every stage.</span>
                  </h2>
                  <p className="text-white-50 lead fw-light mb-5 max-w-600">
                    From the first fabric touch to the final shipment, our specialists protect the detail, consistency, and finish that premium brands demand.
                  </p>
                  <div className="atelier-process" aria-label="Our production approach">
                    <span><i className="bi bi-palette2" aria-hidden="true" />Material</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                    <span><i className="bi bi-scissors" aria-hidden="true" />Craft</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                    <span><i className="bi bi-patch-check" aria-hidden="true" />Assurance</span>
                  </div>
                </div>
                <div className="col-lg-6 py-5 atelier-stage atelier-stage-2">
                  <div className="section-kicker text-accent text-uppercase letter-spacing-2 mb-4">
                    <i className="bi bi-zoom-in" aria-hidden="true" /> Every detail, verified
                  </div>
                  <h2 className="atelier-title text-white font-heading display-4 mb-4">
                    Zoomed in <br /><span>on perfection.</span>
                  </h2>
                  <p className="text-white-50 lead fw-light mb-0 max-w-600">
                    Stitch density, color consistency, and finish are inspected centimeter by centimeter before a single unit ships.
                  </p>
                </div>
              </div>
            </div>
            <div className="atelier-side-label" aria-hidden="true">Morgan Standard · 01</div>
          </section>
        </div>
      </div>

      <section className="section-padding bg-light-premium border-top border-bottom border-dark-subtle" id="why-us">
        <div className="container">
          <div className="text-center mb-5 pb-4" data-aos="fade-up">
            <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">The Morgan Advantage</h6>
            <h2 className="font-heading display-5 mb-0">Why Global Brands Choose Us.</h2>
          </div>
          <div className="row g-4 text-center">
            {stats.map(([value, suffix, title, description], index) => (
              <div className="col-md-3 col-6 tilt-3d" data-aos="fade-up" data-aos-delay={(index + 1) * 100} key={title}>
                <h3 className="display-4 font-heading fw-light mb-3 text-primary" aria-label={`${value}${suffix} ${title}`}>
                  <span data-counter={value} aria-hidden="true">{value}</span><span className="text-accent" aria-hidden="true">{suffix}</span>
                </h3>
                <h5 className="font-heading fs-6 fw-bold mb-2">{title}</h5>
                <p className="text-secondary small fw-light">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" id="gallery">
        <div className="container">
          <div className="row mb-5 pb-3 align-items-end" data-aos="fade-up">
            <div className="col-lg-6">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Inside Our Operations</h6>
              <h2 className="font-heading display-4 mb-0">Factory &amp; Process.</h2>
            </div>
          </div>
          <div className="row g-4 masonry-gallery">
            <div className="col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div role="button" tabIndex={0} className="gallery-img-wrapper lightbox-trigger tilt-3d overflow-hidden position-relative h-100 w-100 border-0 p-0" data-lightbox-src="/images/gallery-production.jpg" data-lightbox-title="Garment Production" data-lightbox-subtitle="Inside Our Operations" data-sound="open" aria-label="Open garment production image">
                <img src="/images/gallery-production.jpg" className="img-fluid w-100 h-100" style={{ objectFit: "cover" }} alt="Garment Production Line" />
                <div className="gallery-caption bg-dark-premium text-white p-3">
                  <span className="text-uppercase letter-spacing-1 small">Garment Production</span><i className="bi bi-arrows-angle-expand" aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div className="row g-4">
                <div className="col-12">
                  <div role="button" tabIndex={0} className="gallery-img-wrapper lightbox-trigger tilt-3d overflow-hidden position-relative w-100 border-0 p-0" data-lightbox-src="/images/gallery-quality.jpg" data-lightbox-title="Quality Inspection" data-lightbox-subtitle="Inside Our Operations" data-sound="open" aria-label="Open quality inspection image">
                    <img src="/images/gallery-quality.jpg" className="img-fluid w-100" alt="Quality Inspection" />
                    <div className="gallery-caption bg-dark-premium text-white p-3">
                      <span className="text-uppercase letter-spacing-1 small">Quality Inspection</span><i className="bi bi-arrows-angle-expand" aria-hidden="true" />
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div role="button" tabIndex={0} className="gallery-img-wrapper lightbox-trigger tilt-3d overflow-hidden position-relative w-100 border-0 p-0" data-lightbox-src="/images/gallery-materials.jpg" data-lightbox-title="Textile Materials" data-lightbox-subtitle="Inside Our Operations" data-sound="open" aria-label="Open textile materials image">
                    <img src="/images/gallery-materials.jpg" className="img-fluid w-100" alt="Textile Materials" />
                    <div className="gallery-caption bg-dark-premium text-white p-3">
                      <span className="text-uppercase letter-spacing-1 small">Textile Materials</span><i className="bi bi-arrows-angle-expand" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-premium text-white" id="contact">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5" data-aos="fade-right">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Get In Touch</h6>
              <h2 className="font-heading display-5 mb-4">Partner With Us.</h2>
              <p className="text-white-50 lead fw-light mb-5">
                We are ready to elevate your apparel sourcing and manufacturing operations. Contact our team to discuss your brand&apos;s requirements.
              </p>
              <ul className="list-unstyled text-white fw-light mb-5">
                <li className="mb-4 d-flex align-items-start">
                  <i className="bi bi-geo-alt-fill text-accent fs-4 me-4 mt-1" />
                  <div>
                    <h6 className="font-heading text-uppercase letter-spacing-1 mb-1 fw-bold">Corporate Office</h6>
                    <span className="text-white-50">Morgan Tower, Gulshan Avenue<br />Dhaka 1212, Bangladesh</span>
                  </div>
                </li>
                <li className="mb-4 d-flex align-items-start">
                  <i className="bi bi-telephone-fill text-accent fs-4 me-4 mt-1" />
                  <div>
                    <h6 className="font-heading text-uppercase letter-spacing-1 mb-1 fw-bold">Phone Enquiries</h6>
                    <span className="text-white-50">+880 2 1234 5678</span>
                  </div>
                </li>
                <li className="mb-4 d-flex align-items-start">
                  <i className="bi bi-envelope-fill text-accent fs-4 me-4 mt-1" />
                  <div>
                    <h6 className="font-heading text-uppercase letter-spacing-1 mb-1 fw-bold">Email</h6>
                    <span className="text-white-50">info@morgandesignbd.com</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="col-lg-7" data-aos="fade-left">
              <div className="bg-white p-5 shadow-premium contact-form-wrapper tilt-3d">
                <h3 className="font-heading text-primary mb-4">Send an Inquiry</h3>
                <form>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="text" className="form-control premium-input" id="name" placeholder="Your Name" required />
                        <label htmlFor="name" className="text-secondary">Full Name</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="text" className="form-control premium-input" id="company" placeholder="Company Name" />
                        <label htmlFor="company" className="text-secondary">Company Name</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="email" className="form-control premium-input" id="email" placeholder="Email Address" required />
                        <label htmlFor="email" className="text-secondary">Email Address</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <select className="form-select premium-input" id="service" defaultValue="">
                          <option value="">Select an interest...</option>
                          <option value="1">Apparel Sourcing</option>
                          <option value="2">Product Development</option>
                          <option value="3">Manufacturing</option>
                          <option value="4">General Inquiry</option>
                        </select>
                        <label htmlFor="service" className="text-secondary">Area of Interest</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <textarea className="form-control premium-input" placeholder="Your message" id="message" style={{ height: 150 }} required />
                        <label htmlFor="message" className="text-secondary">Project Details</label>
                      </div>
                    </div>
                    <div className="col-12 mt-4">
                      <button type="submit" className="btn btn-primary btn-premium btn-premium-dark w-100 py-3 d-flex align-items-center justify-content-center" data-sound="tap">
                        <span>Submit Inquiry</span><i className="bi bi-send ms-2 cta-icon" aria-hidden="true" />
                      </button>
                      <div className="form-status mt-3 text-center" id="formStatus" role="status" aria-live="polite" />
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white border-top border-dark-subtle pt-5">
        <div className="container pt-5 pb-4">
          <div className="row g-5 mb-5">
            <div className="col-lg-4 pe-lg-5" data-aos="fade-up">
              <a className="navbar-brand font-heading text-white letter-spacing-2 fs-4 mb-4 d-inline-block" href="#">
                MORGAN <span className="fw-bold text-accent">DESIGN BD</span>
              </a>
              <p className="text-white-50 mb-5 fw-light pe-lg-4">
                Premium apparel sourcing and manufacturing solutions for global fashion brands. Elevating industry standards from Bangladesh.
              </p>
              <div className="d-flex gap-4">
                <a href="#" className="text-white-50 hover-accent transition" aria-label="LinkedIn" data-sound="tap"><i className="bi bi-linkedin fs-5" aria-hidden="true" /></a>
                <a href="#" className="text-white-50 hover-accent transition" aria-label="Instagram" data-sound="tap"><i className="bi bi-instagram fs-5" aria-hidden="true" /></a>
                <a href="#" className="text-white-50 hover-accent transition" aria-label="X" data-sound="tap"><i className="bi bi-twitter-x fs-5" aria-hidden="true" /></a>
              </div>
            </div>
            <div className="col-lg-2 col-md-4" data-aos="fade-up" data-aos-delay="100">
              <h6 className="font-heading text-uppercase letter-spacing-2 mb-4">Company</h6>
              <ul className="list-unstyled footer-links">
                <li className="mb-3"><a href="#home">Home</a></li>
                <li className="mb-3"><a href="#about">About Us</a></li>
                <li className="mb-3"><a href="#why-us">Why Choose Us</a></li>
                <li className="mb-3"><a href="#gallery">Gallery</a></li>
              </ul>
            </div>
            <div className="col-lg-3 col-md-4" data-aos="fade-up" data-aos-delay="200">
              <h6 className="font-heading text-uppercase letter-spacing-2 mb-4">Services</h6>
              <ul className="list-unstyled footer-links">
                {[
                  "Apparel Sourcing",
                  "Product Development",
                  "Manufacturing Support",
                  "Quality Control",
                  "Logistics",
                ].map((service) => <li className="mb-3" key={service}><a href="#services">{service}</a></li>)}
              </ul>
            </div>
            <div className="col-lg-3 col-md-4" data-aos="fade-up" data-aos-delay="300">
              <h6 className="font-heading text-uppercase letter-spacing-2 mb-4">Certifications</h6>
              <div className="d-flex flex-wrap gap-3">
                <div className="bg-dark p-2 border border-secondary text-center small text-white-50 rounded" style={{ width: 80 }}>ISO<br />9001</div>
                <div className="bg-dark p-2 border border-secondary text-center small text-white-50 rounded" style={{ width: 80 }}>WRAP<br />Gold</div>
                <div className="bg-dark p-2 border border-secondary text-center small text-white-50 rounded" style={{ width: 80 }}>Sedex<br />Member</div>
              </div>
            </div>
          </div>
          <div className="row align-items-center border-top border-dark-subtle pt-4 text-white-50 small fw-light">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy; {new Date().getFullYear()} Morgan Design BD. All Rights Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
              <a href="#" className="text-white-50 text-decoration-none me-4 hover-white">Privacy Policy</a>
              <a href="#" className="text-white-50 text-decoration-none hover-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
