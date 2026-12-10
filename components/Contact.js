import { site, directions, instagram, whatsappNumber } from "../data/site";
import SocialIcon from "./SocialIcon";

export default function Contact() {
  const whatsapp = whatsappNumber;
  return (
    <section id="Contact" className="visit-section band" aria-labelledby="contact-title">
      <div className="visit-heading">
        <div>
          <p className="visit-eyebrow">FIND US IN DARYAGANJ</p>
          <h2 id="contact-title">Visit Our Store</h2>
          <div className="heading-ornament visit-ornament" aria-hidden="true">✦</div>
        </div>
      </div>
      <div className="visit-layout">
        <div className="visit-map">
          <iframe title="Map showing Blue Ribbon Bakery" src="https://maps.google.com/maps?q=28.6469367%2C77.24326&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
        <div className="visit-card">
          <h3>{site.name}</h3>
          <a className="visit-reviews" href={directions} target="_blank" rel="noopener noreferrer">View us on Google Maps</a>
          <div className="visit-detail">
            <span className="visit-detail-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span>
            <div><span className="visit-label">ADDRESS</span><address>{site.address[0]}<br />{site.address[1]}</address></div>
          </div>
          <div className="visit-detail">
            <SocialIcon name="instagram" />
            <div><span className="visit-label">FOLLOW ALONG</span><a href={instagram}>{site.instagramHandle}</a></div>
          </div>
          <div className="visit-detail">
            <SocialIcon name="whatsapp" />
            <div><span className="visit-label">WHATSAPP</span>{whatsapp ? <a href={`https://wa.me/${whatsapp}`}>+91 96678 60309</a> : <span>Number to be confirmed</span>}</div>
          </div>
          <p className="visit-note">Contact the bakery to confirm opening hours and availability.</p>
          <a className="btn visit-directions" href={directions} target="_blank" rel="noopener noreferrer">Get Directions</a>
          <a className="btn light visit-social" href={instagram} target="_blank" rel="noopener noreferrer"><SocialIcon name="instagram" /> Visit our Instagram</a>
        </div>
      </div>
    </section>
  );
}
