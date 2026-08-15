import { certifications } from "../content";
import Image from "next/image";

export default function Certifications() {
  return (
    <section className="section-padding bg-light-premium certification-section">
      <div className="container">
        <div className="row align-items-end mb-5" data-aos="fade-up">
          <div className="col-lg-7">
            <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Certifications</h6>
            <h2 className="font-heading display-5 mb-0">Our achievements inspire us always to do better</h2>
          </div>
          <div className="col-lg-5 mt-4 mt-lg-0">
            <p className="text-secondary lead fw-light mb-0">Recognized standards support responsible sourcing, safer workplaces and consistent product quality.</p>
          </div>
        </div>
        <div className="certification-marquee" data-aos="fade-up">
          <div className="certification-marquee-track">
            {[0, 1].map((group) => (
              <div className="certification-marquee-group" aria-hidden={group === 1} key={group}>
                {certifications.map((item) => (
                  <article className="certification-card" key={`${group}-${item.short}`}>
                    <div className="certification-logo">
                      <Image src={item.image} alt={`${item.name} certification`} width={160} height={98} sizes="160px" />
                    </div>
                    <strong>{item.short}</strong>
                    <span>{item.name}</span>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
