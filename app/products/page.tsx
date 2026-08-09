import type { Metadata } from "next";
import Image from "next/image";
import Certifications from "../components/Certifications";
import ContactCta from "../components/ContactCta";
import PageHero from "../components/PageHero";
import { products } from "../content";

export const metadata: Metadata = {
  title: "Products | Morgan Design BD",
  description: "Explore Morgan Design BD knit, woven, sweater and home textile sourcing and manufacturing capabilities.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero eyebrow="Our Products" title="Made for Global Markets" intro="Knit, woven, sweater and home-textile programmes developed through compliant factories with competitive pricing and dependable quality." image="/images/live/home/trusted.jpg" video="/videos/heroes/products.mp4" />
      <section className="section-padding bg-white">
        <div className="container">
          <div className="product-category-list">
            {products.map((product, index) => (
              <article className="product-category-row" data-aos="fade-up" key={product.slug}>
                <a href={`/products/${product.slug}`} className="product-category-image">
                  <Image src={product.image} alt={`${product.name} collection`} fill sizes="(max-width: 991px) 100vw, 50vw" />
                </a>
                <div className="product-category-copy">
                  <span className="text-accent text-uppercase letter-spacing-2 small fw-semibold">Collection 0{index + 1}</span>
                  <h2 className="font-heading display-5 mt-3">{product.name}</h2>
                  <h3 className="product-tagline">{product.tagline}</h3>
                  <p>{product.summary}</p>
                  <a href={`/products/${product.slug}`} className="link-arrow text-primary text-decoration-none text-uppercase letter-spacing-2 fw-medium">Explore {product.name} <i className="bi bi-arrow-right ms-2" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Certifications />
      <ContactCta />
    </>
  );
}
