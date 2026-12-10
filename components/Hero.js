import { site } from "../data/site";

export default function Hero() {
  return (
    <div className="home-intro">
      <section id="Home" className="hero">
        <div>
          <label>{site.location}</label>
          <h1>
            {site.heroTitle[0]}
            <br />
            {site.heroTitle[1]}
          </h1>
          <p>
            {site.heroDescription[0]}
            <br /> {site.heroDescription[1]}
          </p>
          <a className="btn" href="#Shop">
            Shop Cakes →
          </a>{" "}
          <a className="btn light" href="#Custom">
            Custom Cake
          </a>
        </div>
      </section>



      <div className="benefits">
        {site.benefits.map(([i, t, s]) => (
          <div key={t}>
            <em>{i}</em>
            <span>
              {t}
              <small>{s}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
