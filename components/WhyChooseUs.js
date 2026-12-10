import { site } from "../data/site";

export default function WhyChooseUs() {
  return (
    <section className="band why-us" aria-labelledby="why-us-title">
      <div className="section-heading">
        <h2 id="why-us-title">Why Choose Blue Ribbon Bakery?</h2>
        <div className="heading-ornament" aria-hidden="true">✦</div>
      </div>
      <div className="reasons-grid">
        {site.reasons.map(([icon, title, description], index) => (
          <article key={title}>
            <span className="reason-icon" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true">{[<><path d="M5 19C5 10 9 6 20 5c0 9-4 14-12 14"/><path d="M4 21c3-5 6-8 11-10"/></>, <><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>, <><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 0-4 2 2 0 0 1 0-4h3a5 5 0 0 0 5-5c-1-3-4-5-9-5Z"/><circle cx="8" cy="9" r=".8"/><circle cx="12" cy="7" r=".8"/><circle cx="16" cy="9" r=".8"/></>, <><path d="m12 3 2 1 2-.3 1 2 2 1-.3 2 1.3 2-1.3 2 .3 2-2 1-1 2-2-.3-2 1-2-1-2 .3-1-2-2-1 .3-2L3 11l1.3-2L4 7l2-1 1-2 2 .3Z"/><path d="m8 11 3 3 5-5"/></>][index]}</svg></span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
