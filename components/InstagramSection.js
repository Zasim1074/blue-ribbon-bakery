import { useRef, useState } from "react";
import { instagram, posts } from "../data/site";
import SocialIcon from "./SocialIcon";

export default function InstagramSection() {
  const reels = useRef(null);
  const [position, setPosition] = useState({ start: true, end: false });

  function updatePosition() {
    const element = reels.current;
    if (!element) return;
    setPosition({ start: element.scrollLeft < 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
  }

  function move(direction) {
    const element = reels.current;
    const card = element?.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section id="Instagram" className="band instagram-section" aria-labelledby="instagram-title">
      <div className="section-heading">
        <span className="instagram-eyebrow">A LITTLE MORE FROM THE BAKERY</span>
        <h2 id="instagram-title">Check Out Our IG Page</h2>
        <p>Follow along for cakes, treats and celebrations.</p>
        <div className="heading-ornament" aria-hidden="true">✦</div>
      </div>
      <div className="reel-carousel">
        <div className="reel-track" ref={reels} onScroll={updatePosition}>
          {posts.map(([id, title, description, extension = "webp"]) => (
            <a className="reel-card" key={id} href={`https://www.instagram.com/p/${id}/`} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${title} on Instagram`}>
              <img src={`/images/${id}.${extension}`} alt="" loading="lazy" />
              <span className="reel-play" aria-hidden="true">▶</span>
              <span className="reel-caption"><strong>{title}</strong><span>{description}</span></span>
            </a>
          ))}
        </div>
        <button className="reel-arrow reel-arrow-prev" type="button" aria-label="Previous reels" disabled={position.start} onClick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
        <button className="reel-arrow reel-arrow-next" type="button" aria-label="Next reels" disabled={position.end} onClick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
      </div>
      <div className="instagram-action"><a className="btn" href={instagram} target="_blank" rel="noopener noreferrer"><SocialIcon name="instagram" /> Follow @blueribbonbakery7</a></div>
    </section>
  );
}
