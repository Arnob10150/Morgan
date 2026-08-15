type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  video: string;
};

export default function PageHero({ eyebrow, title, intro, video, image = "/images/live/home/trusted.jpg" }: PageHeroProps) {
  return (
    <header className="page-hero" style={{ backgroundImage: `url('${image}')` }}>
      <div className="page-hero-media" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="metadata" poster={image}>
          <source src={video} type="video/mp4" />
        </video>
      </div>
      <div className="page-hero-overlay" aria-hidden="true" />
      <div className="container position-relative z-1">
        <div className="page-hero-content" data-aos="fade-up">
          <div className="hero-eyebrow text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">
            <span className="eyebrow-rule" aria-hidden="true" />{eyebrow}
          </div>
          <h1 className="font-heading text-white display-3 mb-4">{title}</h1>
          <p className="lead text-white-50 fw-light mb-0 max-w-600">{intro}</p>
        </div>
      </div>
    </header>
  );
}
