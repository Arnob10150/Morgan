import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Certifications from "../../components/Certifications";
import ContactCta from "../../components/ContactCta";
import PageHero from "../../components/PageHero";
import { contactDetails, products } from "../../content";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return product ? { title: product.pageTitle, description: product.summary } : {};
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <>
      <PageHero eyebrow={product.eyebrow} title={product.name} intro={product.tagline} image={product.image} video={`/videos/heroes/${product.slug}.mp4`} />
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-7" data-aos="fade-right">
              <div className="product-detail-image position-relative shadow-premium">
                <Image src={product.image} alt={`${product.name} products by Morgan Design`} fill sizes="(max-width: 991px) 100vw, 60vw" />
              </div>
            </div>
            <aside className="col-lg-5" data-aos="fade-left">
              <div className="product-profile-card">
                <span className="text-accent text-uppercase letter-spacing-2 small fw-semibold">Company Profile</span>
                <h2 className="font-heading mt-3">Develop with Morgan Design.</h2>
                <p>{product.summary}</p>
                <ul>
                  <li><i className="bi bi-check-circle" />High-quality product</li>
                  <li><i className="bi bi-check-circle" />Competitive price</li>
                  <li><i className="bi bi-check-circle" />Quality assurance</li>
                  <li><i className="bi bi-check-circle" />On-time delivery and tracking</li>
                </ul>
                <a href="https://www.morgandesignbd.com/public/files/MORGAN-DESIGN-COMPANY-PROFILE-2022.pdf" target="_blank" rel="noreferrer" className="btn btn-primary btn-premium btn-premium-dark w-100">Download Company Profile</a>
                <div className="product-profile-support">
                  <strong>Have Questions?</strong>
                  <span>Our Client Care Managers Are On Call 24/7 To Answer Your Question.</span>
                </div>
                <div className="product-profile-contact">
                  <a href={`mailto:${contactDetails.productEmail}`}><i className="bi bi-envelope" />{contactDetails.productEmail}</a>
                  <a href={`tel:${contactDetails.phones[0]}`}><i className="bi bi-telephone" />{contactDetails.phones[0]}</a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="live-product-gallery" aria-label={`${product.name} product gallery`}>
        {product.gallery.map((image, index) => (
          <div className="live-product-gallery-item" data-aos="zoom-in" data-aos-delay={(index % 4) * 60} key={image}>
            <Image src={image} alt={`${product.name} product ${index + 1}`} fill sizes="(max-width: 575px) 50vw, (max-width: 991px) 33vw, 25vw" />
          </div>
        ))}
      </section>
      <section className="section-padding bg-light-premium">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6" data-aos="fade-up"><span className="detail-number">01</span><h2 className="font-heading display-6 mb-3">{product.secondaryTitle}</h2><p className="text-secondary lead fw-light">{product.secondaryText}</p></div>
            <div className="col-lg-6" data-aos="fade-up" data-aos-delay="120"><span className="detail-number">02</span><h2 className="font-heading display-6 mb-3">{product.closingTitle}</h2><p className="text-secondary lead fw-light">{product.closingText}</p></div>
          </div>
          <p className="product-production-note text-center mt-5 mb-0" data-aos="fade-up">
            {product.productionTitle}
          </p>
        </div>
      </section>
      <Certifications />
      <ContactCta />
    </>
  );
}
