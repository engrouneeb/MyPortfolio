import type { Metadata } from "next";
import { profile } from "@/data/profile";
import ParallaxSection from "@/components/ParallaxSection";
import ContactForm from "@/components/ContactForm";
import MapLoader from "@/components/MapLoader";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.name}, software engineer in ${profile.location}, for mobile app and full stack development work.`,
};

export default function ContactPage() {
  return (
    <div className="content">
      <div className="column-content">
        <ParallaxSection
          bg="/images/bg/hero-3.jpg"
          title={
            <>
              Get in <span>Touch</span>
            </>
          }
          text="Tell me about your app or project. I usually reply within a day."
        />
        <section>
          <div className="contact-detail-wrap fl-wrap">
            <div className="row">
              <div className="col-md-4">
                <div className="contact-detail fl-wrap">
                  <i className="fa-solid fa-phone"></i>
                  <h3>Phone / WhatsApp</h3>
                  <p>Call or message me on WhatsApp</p>
                  <ul>
                    <li>
                      <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                        {profile.phone}
                      </a>
                    </li>
                  </ul>
                  <span className="card-item_num">01.</span>
                </div>
              </div>
              <div className="col-md-4">
                <div className="contact-detail fl-wrap">
                  <i className="fa-solid fa-envelope"></i>
                  <h3>Email</h3>
                  <p>Best for project briefs and job offers</p>
                  <ul>
                    <li>
                      <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    </li>
                  </ul>
                  <span className="card-item_num">02.</span>
                </div>
              </div>
              <div className="col-md-4">
                <div className="contact-detail fl-wrap">
                  <i className="fa-solid fa-map-location-dot"></i>
                  <h3>Location</h3>
                  <p>Working remotely with clients worldwide</p>
                  <ul>
                    <li>
                      <a>{profile.location}</a>
                    </li>
                  </ul>
                  <span className="card-item_num">03.</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <MapLoader />
        <section>
          <div className="wrap-inner fl-wrap">
            <div className="container">
              <div className="section-title fl-wrap">
                <h2>
                  Send a <span>Message</span>
                </h2>
                <h4>Describe what you need and I will get back to you with next steps.</h4>
              </div>
              <div className="fl-wrap">
                <ContactForm />
              </div>
            </div>
            <div className="pattern-bg right-pos"></div>
            <div className="sec-dec"></div>
          </div>
        </section>
      </div>
    </div>
  );
}
