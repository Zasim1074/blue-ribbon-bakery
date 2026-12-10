import { useEffect, useState } from "react";
import { instagram, posts } from "../data/site";

export default function InstagramSection() {
  const [mobile, setMobile] = useState(false);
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
      <div className="instagram-grid">
        {posts.map(([id, title], index) => (
          <div key={id} className="instagram-embed" inert={mobile && index >= 2 ? true : undefined}>
            <div className="instagram-embed-viewport"><iframe title={`${title} Instagram post`} src={`https://www.instagram.com/p/${id}/embed/`} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div>
          </div>
        ))}
      </div>
      </div>
      <div className="instagram-action"><a className="btn" href={instagram} target="_blank" rel="noopener noreferrer">Follow @blueribbonbakery7</a></div>
    </section>
  );
}
