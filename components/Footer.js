import { site, phoneLink, directions, instagram } from "../data/site";
import SocialIcon from "./SocialIcon";

export default function Footer() {
  return (
      <footer className="bakery-footer">
        <div>
          <a className="footer-brand" href="#Home">
            <img src="/images/logo.png" alt="" />
            <span>{site.name}</span>
          </a>
          <p>
            <i>{site.tagline}</i>
          </p>
        </div>
        <div>
          <h2>Visit the bakery</h2>
          <address>
            {site.address[0]}
            <br />
            {site.address[1]}
          </address>
          <a href={directions}>Directions on Google Maps</a>
        </div>
        <div>
          <h2>Get in touch</h2>
          <a href={phoneLink}>{site.phone}</a>
          <a className="social-link-with-icon" href={instagram}><SocialIcon name="instagram" /> Instagram · {site.instagramHandle}</a>
        </div>
        <div>
          <h2>Explore</h2>
          <a href="#Cakes">Shop cakes</a>
          <a href="#Contact">Custom cakes</a>
          <a href="#About">Our story</a>
        </div>
      </footer>
  );
}
