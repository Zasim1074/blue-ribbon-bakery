import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { directions, site } from "../data/site";

export default function CustomerReviews() {
  const [expandedReviews, setExpandedReviews] = useState([]);
  const carousel = useRef(null);
  const [paused, setPaused] = useState(false);
  const settleTimer = useRef(null);
  function cycleWidth(track) {
    return track.children[site.reviewExamples.length].offsetLeft - track.children[0].offsetLeft;
  }
  useLayoutEffect(() => {
    const track = carousel.current;
    track.scrollLeft = cycleWidth(track);
    return () => window.clearTimeout(settleTimer.current);
  }, []);
  function normalize() {
    const track = carousel.current;
    if (!track) return;
    const cycle = cycleWidth(track);
    if (track.scrollLeft >= cycle * 2 - 1) track.scrollLeft -= cycle;
    else if (track.scrollLeft < cycle - 1) track.scrollLeft += cycle;
  }
  function move(direction) {
    const track = carousel.current;
    if (!track) return;
    const step = track.firstElementChild.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({ left: direction * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  function handleScroll() {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(normalize, 150);
  }
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = carousel.current;
    let frame, previous, position = track.scrollLeft;
    function animate(time) {
      if (window.matchMedia("(max-width: 720px)").matches) {
        previous = undefined;
      } else if (previous !== undefined) {
        const step = track.firstElementChild.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
        position += step * Math.min(time - previous, 50) / 7000;
        const cycle = cycleWidth(track);
        if (position >= cycle * 2) position -= cycle;
        track.scrollLeft = position;
      }
      if (!window.matchMedia("(max-width: 720px)").matches) previous = time;
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  return (
    <section className="band customer-reviews" aria-labelledby="reviews-title">
      <div className="section-heading">
        <span className="reviews-label">HAPPY CUSTOMERS</span>
        <h2 id="reviews-title">What Our Customers Say</h2>
        <p>Illustrative feedback for this demo</p>
        <div className="heading-ornament" aria-hidden="true">✦</div>
      </div>
      <div className="reviews-carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
        <button className="review-arrow previous" type="button" aria-label="Previous review" onClick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
        <div className="reviews-grid" ref={carousel} onScroll={paused ? handleScroll : undefined} tabIndex={0} aria-label="Example customer reviews">
          {[0, 1, 2].flatMap((copy) => site.reviewExamples.map(([title, quote], index) => <article className="review-card" key={`${copy}-${title}`} aria-hidden={copy !== 1}>
            <div className="review-author"><span className="review-avatar" aria-hidden="true">{String.fromCharCode(65 + index)}</span><div><h3>{title}</h3><span className="review-stars" aria-label="Example rating: 5 out of 5 stars">★★★★★</span></div></div>
            <p><span className="review-mark" aria-hidden="true">“</span>{quote}</p>
          </article>))}
        </div>
        <button className="review-arrow next" type="button" aria-label="Next review" onClick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
      </div>
      <div className="mobile-reviews" aria-label="Example customer reviews">
        {[0, 1].map((row) => <div className="mobile-review-row" key={row}><div className="mobile-review-track">
        {[0, 1].map((copy) => <div className="mobile-review-group" key={copy}>
        {site.reviewExamples.slice(row * 3, row * 3 + 3).map(([title, quote], offset) => {
          const index = row * 3 + offset;
          const expanded = expandedReviews.includes(index);
          return <article className="mobile-review-card" key={title}>
            <div className="review-author"><span className="review-avatar" aria-hidden="true">{String.fromCharCode(65 + index)}</span><div><h3>{title}</h3><span className="review-stars" aria-label="Example rating: 5 out of 5 stars">★★★★★</span></div></div>
            <p id={`mobile-review-${copy}-${index}`} className={expanded ? "is-expanded" : ""}>{quote}</p>
            <button type="button" aria-expanded={expanded} aria-controls={`mobile-review-${copy}-${index}`} onClick={() => setExpandedReviews((old) => expanded ? old.filter((item) => item !== index) : [...old, index])}>{expanded ? "View less" : "View more"}</button>
          </article>;
        })}</div>)}</div></div>)}
      </div>
      <div className="review-invitation">
        <div className="google-badge" aria-hidden="true"><b>G</b><span>Google Reviews</span></div>
        <div className="review-invitation-copy">
          <h3>Enjoyed Blue Ribbon? Rate us on Google</h3>
          <p>Share your experience and help others find the bakery.</p>
          <div className="invitation-stars" aria-hidden="true">★ ★ ★ ★ ★</div>
        </div>
        <a className="review-link" href={directions}><span aria-hidden="true">G</span> Find us on Google Maps</a>
      </div>
    </section>
  );
}
