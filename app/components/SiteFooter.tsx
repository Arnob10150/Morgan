import Image from "next/image";
import { contactDetails, products, siteNavigation, socialLinks } from "../content";

export default function SiteFooter() {
  return (
    <footer className="bg-black text-white border-top border-dark-subtle pt-5">
      <div className="container pt-5 pb-4">
        <div className="row g-5 mb-5">
          <div className="col-lg-4 pe-lg-5" data-aos="fade-up">
            <a className="footer-brand d-inline-block mb-4" href="/" aria-label="Morgan Design BD home">
              <Image src="/images/live/logo-white.png" alt="Morgan Design BD" width={355} height={77} className="footer-logo" />
            </a>
            <p className="text-white-50 mb-4 fw-light pe-lg-4">
              A well-reputed readymade garment sourcing and apparel buying agent working with our own and partner factories across Bangladesh.
            </p>
            <a href={`mailto:${contactDetails.email}`} className="footer-contact-link">{contactDetails.email}</a>
            <ul className="footer-social list-unstyled d-flex gap-2 mt-4 mb-0">
              {socialLinks.map((social) => (
                <li key={social.href}>
                  <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                    <i className={`bi ${social.icon}`} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-2 col-md-4" data-aos="fade-up" data-aos-delay="100">
            <h6 className="font-heading text-uppercase letter-spacing-2 mb-4">Company</h6>
            <ul className="list-unstyled footer-links">
              {siteNavigation.slice(0, 6).map((item) => <li className="mb-3" key={item.href}><a href={item.href}>{item.label}</a></li>)}
            </ul>
          </div>
          <div className="col-lg-2 col-md-4" data-aos="fade-up" data-aos-delay="200">
            <h6 className="font-heading text-uppercase letter-spacing-2 mb-4">Textile Products</h6>
            <ul className="list-unstyled footer-links">
              {products.map((product) => <li className="mb-3" key={product.slug}><a href={`/products/${product.slug}`}>{product.name}</a></li>)}
              <li className="mb-3"><a href="/products">All Products</a></li>
              {/* Blog temporarily disabled.
              <li className="mb-3"><a href="/blog">Our Blogs</a></li> */}
            </ul>
          </div>
          <div className="col-lg-4 col-md-4" data-aos="fade-up" data-aos-delay="300">
            <h6 className="font-heading text-uppercase letter-spacing-2 mb-4">Bangladesh Office</h6>
            <p className="text-white-50 fw-light mb-3">{contactDetails.address}</p>
            {contactDetails.phones.map((phone) => (
              <p className="mb-1" key={phone}>
                <a className="footer-contact-link" href={`tel:${phone.replace(/[\s-]/g, "")}`}>{phone}</a>
              </p>
            ))}
          </div>
        </div>

        <div className="row align-items-center border-top border-dark-subtle pt-4 text-white-50 small fw-light">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            &copy; {new Date().getFullYear()} Morgan Design BD. All Rights Reserved.
          </div>
          <div className="col-md-6 text-center text-md-end">
            Product sourcing, development, manufacturing &amp; logistic support.
          </div>
        </div>
      </div>
    </footer>
  );
}
