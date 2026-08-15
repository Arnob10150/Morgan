import type { Metadata } from "next";
import Image from "next/image";
import ContactCta from "../components/ContactCta";
import PageHero from "../components/PageHero";
import { blogPosts } from "../content";

export const metadata: Metadata = {
  title: "Textile Insights | Morgan Design BD",
  description: "Read Morgan Design BD insights about fabrics, apparel production and garment sourcing.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Textile Insights" title="Knowledge from the Apparel Floor" intro="Practical perspectives on fabric, sourcing, production and the processes behind dependable garments." image="/images/live/home/steps.jpg" video="/videos/heroes/blog.mp4" />
      <section className="section-padding bg-light-premium">
        <div className="container">
          <div className="row g-4">
            {blogPosts.map((post, index) => (
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay={index * 100} key={post.title}>
                <article className="blog-card">
                  <a href={post.href} target="_blank" rel="noreferrer" className="blog-card-image"><Image src={post.image} alt="" fill sizes="(max-width: 991px) 100vw, 33vw" /></a>
                  <div className="blog-card-copy"><span>Apparel Insights</span><h2>{post.title}</h2><p>{post.excerpt}</p><a href={post.href} target="_blank" rel="noreferrer" className="link-arrow">Read Article <i className="bi bi-arrow-up-right" /></a></div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
