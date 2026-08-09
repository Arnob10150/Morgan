import type { Metadata } from "next";
import Certifications from "../components/Certifications";
import PageHero from "../components/PageHero";
import { contactDetails } from "../content";

export const metadata: Metadata = {
  title: "Contact Us | Morgan Design BD",
  description: "Contact Morgan Design BD in Mohakhali, Dhaka for apparel sourcing, product development and manufacturing support.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let’s Explore Possibilities" intro="Questions, concerns or ideas? Our team is ready to discuss a sourcing, development or manufacturing collaboration." image="/images/live/about/quality.jpg" video="/videos/heroes/contact.mp4" />
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5" data-aos="fade-right">
              <h6 className="text-accent text-uppercase letter-spacing-2 mb-3 fw-medium">Get in Touch</h6>
              <h2 className="font-heading display-5 mb-4">Head Office,<br />Bangladesh.</h2>
              <p className="text-secondary lead fw-light mb-5">We are ready to answer your questions and explore the possibilities of working together.</p>
              <div className="contact-detail-stack">
                <div><i className="bi bi-geo-alt" /><span><strong>Bangladesh Office</strong>{contactDetails.address}</span></div>
                <div><i className="bi bi-telephone" /><span><strong>Call Us</strong>{contactDetails.phones.map((phone) => <a href={`tel:${phone.replace(/\s/g, "")}`} key={phone}>{phone}</a>)}</span></div>
                <div><i className="bi bi-envelope" /><span><strong>Send Email</strong><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></span></div>
                <div><i className="bi bi-clock" /><span><strong>Office Hours</strong>{contactDetails.hours}</span></div>
              </div>
            </div>
            <div className="col-lg-7" data-aos="fade-left">
              <div className="bg-light-premium p-4 p-md-5 shadow-premium contact-form-wrapper">
                <span className="text-accent text-uppercase letter-spacing-2 small fw-semibold">Send an Inquiry</span>
                <h2 className="font-heading text-primary mb-4 mt-2">Tell us what you need.</h2>
                <form>
                  <div className="row g-4">
                    <div className="col-md-6"><div className="form-floating"><input type="text" className="form-control premium-input" id="name" placeholder="Your Name" required /><label htmlFor="name">Full Name</label></div></div>
                    <div className="col-md-6"><div className="form-floating"><input type="text" className="form-control premium-input" id="company" placeholder="Company Name" /><label htmlFor="company">Company Name</label></div></div>
                    <div className="col-md-6"><div className="form-floating"><input type="email" className="form-control premium-input" id="email" placeholder="Email Address" required /><label htmlFor="email">Email Address</label></div></div>
                    <div className="col-md-6"><div className="form-floating"><select className="form-select premium-input" id="service" defaultValue=""><option value="">Select an interest...</option><option>Knit</option><option>Woven</option><option>Sweater</option><option>Home Textile</option><option>General Inquiry</option></select><label htmlFor="service">Area of Interest</label></div></div>
                    <div className="col-12"><div className="form-floating"><textarea className="form-control premium-input" placeholder="Your message" id="message" style={{ height: 160 }} required /><label htmlFor="message">Project Details</label></div></div>
                    <div className="col-12"><button type="submit" className="btn btn-primary btn-premium btn-premium-dark w-100 py-3" data-sound="tap"><span>Submit Inquiry</span><i className="bi bi-send ms-2" /></button><div className="form-status mt-3 text-center" id="formStatus" role="status" aria-live="polite" /></div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Certifications />
    </>
  );
}
