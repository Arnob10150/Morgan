import type { Metadata } from "next";
import Image from "next/image";
import ContactCta from "../components/ContactCta";
import PageHero from "../components/PageHero";
import Certifications from "../components/Certifications";
import { processSteps } from "../content";

export const metadata: Metadata = {
  title: "Our Working Process - Morgan Design",
  description: "Explore Morgan Design BD's product development, merchandising, production, quality, compliance and logistics process.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero eyebrow="Our Process" title="The Ways to Keep Business Growing" intro="A connected workflow that protects your product, commercial targets, quality requirements and delivery schedule from concept to shipment." image="/images/live/process/management.jpg" video="/videos/heroes/process.mp4" />
      <section className="section-padding bg-light-premium">
        <div className="container">
          <div className="row align-items-end mb-5" data-aos="fade-up">
            <div className="col-lg-7">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Working Procedures</h6>
              <h2 className="font-heading display-5 mb-0">Every stage has an owner<br />and a quality objective.</h2>
            </div>
            <div className="col-lg-5 mt-4 mt-lg-0">
              <p className="text-secondary lead fw-light mb-0">
                Seven connected stages take a programme from first concept through to delivered cartons.
              </p>
            </div>
          </div>

          <div className="process-card-grid">
            {processSteps.map((step, index) => (
              <article className="process-card" data-aos="fade-up" data-aos-delay={(index % 4) * 80} key={step.title}>
                <div className="process-card-thumb">
                  <Image
                    src={step.image}
                    alt={`${step.title} at Morgan Design`}
                    width={step.width}
                    height={step.height}
                    sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 25vw"
                  />
                  <span className="process-card-step">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="process-card-body">
                  <div className="process-card-head">
                    <i className={`bi ${step.icon}`} aria-hidden="true" />
                    <h3 className="font-heading">{step.title}</h3>
                  </div>
                  <p>{step.text}</p>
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
