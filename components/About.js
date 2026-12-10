import { site } from "../data/site";
import { img } from "../lib/storefront";

export default function About() {
  return (
    <section id="About" className="about-story band" aria-labelledby="about-title">
      <div className="about-story-heading">
        <p className="about-eyebrow">{site.aboutOrigin}</p>
        <h2 id="about-title">{site.aboutTitle}</h2>
        <div className="about-divider" aria-hidden="true">✦</div>
      </div>
      <div className="about-story-image">
        <img loading="lazy" src={img("daryaganj-bakery-display")} alt="Bakery cake and pastry display" />
        <div className="about-image-caption"><span>BLUE RIBBON BAKERY</span><strong>Your neighbourhood bakery<br />in the heart of Old Delhi.</strong></div>
      </div>
      <div className="about-story-copy">
        {site.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <div className="about-highlights">
          {site.aboutHighlights.map(([title, description]) => (
            <div key={title}><strong>{title}</strong><span>{description}</span></div>
          ))}
        </div>
        <div className="about-actions">
          <a className="btn" href="#Cakes">Explore our cakes →</a>
          <a className="about-contact-link" href="#Contact">Visit or contact us</a>
        </div>
      </div>
    </section>
  );
}
