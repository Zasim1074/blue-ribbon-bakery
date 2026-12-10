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
          <a className="btn" href="#Cakes">
            Shop Cakes →
          </a>{" "}
          <a className="btn light" href="#Contact">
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
