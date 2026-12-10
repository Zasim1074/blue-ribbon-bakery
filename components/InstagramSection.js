import { useEffect, useRef, useState } from "react";
import { instagram, posts } from "../data/site";
import SocialIcon from "./SocialIcon";

export default function InstagramSection() {
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState(0);
  const reels = useRef(null);
  function move(direction) {
    const next = Math.max(0, Math.min(posts.length - 1, active + direction));
    reels.current.scrollTo({ left: next * reels.current.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    setActive(next);
  }
  useEffect(() => {
    const media = window.matchMedia("(max-width: 720px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <section id="Instagram" className="band instagram-section" aria-labelledby="instagram-title">
      <div className="section-heading">
        <span className="instagram-eyebrow">A LITTLE MORE FROM THE BAKERY</span>
        <h2 id="instagram-title">Check Out Our IG Page</h2>
        <p>Follow along for cakes, treats and celebrations.</p>
        <div className="heading-ornament" aria-hidden="true">✦</div>
      </div>
      <div className="instagram-preview">
      <div className="instagram-grid" ref={reels} onScroll={(event) => { if (mobile) setActive(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth)); }}>
        {posts.map(([id, title], index) => (
          <div key={id} className="instagram-embed" inert={mobile && index !== active ? true : undefined}>
            <div className="instagram-embed-viewport"><iframe title={`${title} Instagram post`} src={`https://www.instagram.com/p/${id}/embed/`} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div>
          </div>
        ))}
      </div>
      <div className="instagram-controls" aria-label="Reel navigation">
        <button type="button" aria-label="Previous reel" disabled={active === 0} onClick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
        <button type="button" aria-label="Next reel" disabled={active === posts.length - 1} onClick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
      </div>
      </div>
      <div className="instagram-action"><a className="btn" href={instagram} target="_blank" rel="noopener noreferrer"><SocialIcon name="instagram" /> Follow @blueribbonbakery7</a></div>
    </section>
  );
}
