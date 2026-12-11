import { useEffect, useState } from "react";
import { site } from "../data/site";

export default function Hero() {
  const [isAndroid, setIsAndroid] = useState(false);
  useEffect(() => {
    setIsAndroid(/Android/i.test(navigator.userAgent));
  }, []);
  return (
    <div className={`home-intro${isAndroid ? " android-home" : ""}`}>
      <section id="Home" className="hero">
        <div className="hero-festive" aria-hidden="true">
          <div className="hero-lights" />
          <div className="hero-snow">
            {Array.from({ length: 36 }, (_, i) => (
              <span key={i} style={{ "--snow-x": `${(i * 37 + 7) % 100}%`, "--snow-size": `${2 + (i % 3)}px`, "--snow-duration": `${9 + (i % 7)}s`, "--snow-delay": `${-(i * 1.7) % 16}s`, "--snow-drift": `${(i % 2 ? 1 : -1) * (14 + i % 20)}px` }} />
            ))}
          </div>
        </div>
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
          <div className="hero-actions"><a className="btn" href="#Cakes">
            Shop Cakes →
          </a>
          <a className="btn light" href="#Custom">
            Custom Cake
          </a></div>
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
