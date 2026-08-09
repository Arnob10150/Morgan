export default function ContactCta() {
  return (
    <section className="contact-cta bg-dark-premium text-white">
      <div className="container">
        <div className="contact-cta-inner" data-aos="fade-up">
          <div>
            <span className="text-accent text-uppercase letter-spacing-2 small fw-semibold">Are you ready to get started?</span>
            <h2 className="font-heading display-5 mb-0 mt-3">Let’s explore a collaboration.</h2>
          </div>
          <a href="/contact-us" className="btn btn-accent-solid d-inline-flex align-items-center gap-2" data-sound="tap">
            Contact Us <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
