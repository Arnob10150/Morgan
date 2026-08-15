import Image from "next/image";

/**
 * Contact page hero.
 *
 * Uses a moving navy gradient instead of a background video: the contact page
 * is where a buyer is trying to read details and act, so a lighter, calmer
 * backdrop suits it better than autoplaying footage.
 */
export default function ContactHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <header className="contact-hero">
      <div className="contact-hero-wave" aria-hidden="true" />
      <div className="container position-relative z-1">
        <div className="row align-items-center g-5">
          <div className="col-lg-7" data-aos="fade-up">
            <div className="hero-eyebrow text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">
              <span className="eyebrow-rule" aria-hidden="true" />
              {eyebrow}
            </div>
            <h1 className="font-heading text-white display-3 mb-4">{title}</h1>
            <p className="lead text-white-50 fw-light mb-0 max-w-600">{intro}</p>
          </div>
          <div className="col-lg-5 d-flex justify-content-lg-end justify-content-center" data-aos="fade-left">
            <div className="brand-card">
              <div className="brand-card__content">
                <Image
                  src="/images/live/logo-white.png"
                  alt="Morgan Design BD"
                  width={355}
                  height={77}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
