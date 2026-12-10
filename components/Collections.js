import { useRef, useState } from "react";
import { categories, products, site } from "../data/site";
import { img } from "../lib/storefront";
import ProductGrid from "./ProductGrid";
import CollectionIcon from "./CollectionIcon";

export default function Collections({ fav, heart, openCake, reduceMotion }) {
  const [active, setActive] = useState(0);
  const [category, setCategory] = useState("");
  const tabs = useRef([]);

  function onTabKeyDown(event, index) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? site.collectionTabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + site.collectionTabs.length) % site.collectionTabs.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="Cakes" className="band" aria-labelledby="collections-title">
      <h2 id="collections-title">Order from Our Menu</h2>
      <div className="heading-ornament menu-ornament" aria-hidden="true">✦</div>
      <div className="collection-tab-list" role="tablist" aria-label="Bakery collections">
        {site.collectionTabs.map(({ label, icon }, index) => (
          <button key={label} ref={(node) => { tabs.current[index] = node; }} id={`collection-tab-${index}`} role="tab" type="button" aria-selected={active === index} aria-controls="collection-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => onTabKeyDown(event, index)} className="collection-tab">
            <CollectionIcon name={icon} />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div id="collection-panel" role="tabpanel" aria-labelledby={`collection-tab-${active}`} className="collection-panel" tabIndex={0}>
        {active === 0 ? (
          <>
            <div className="collection-filters" aria-label="Cake collections">
              {["All cakes", ...Object.keys(categories)].map((name) => (
                <button type="button" key={name} aria-pressed={(category || "All cakes") === name} onClick={() => setCategory(name === "All cakes" ? "" : name)}>{name}</button>
              ))}
            </div>
            <ProductGrid key={category || "all"} previewRows items={category ? categories[category].map((index) => products[index]) : products} {...{ fav, heart, openCake, reduceMotion }} />
          </>
        ) : active === 3 ? (
          <>
            <p className="collection-disclaimer">Demo picks — new arrivals and availability are yet to be confirmed.</p>
            <ProductGrid previewRows items={site.newArrivalProductIds.map((id) => products.find((product) => product[0] === id)).filter(Boolean)} {...{ fav, heart, openCake, reduceMotion }} />
          </>
        ) : (
          <>
            <p className="collection-disclaimer">Illustrative items and images — please contact the bakery for current availability.</p>
            <div className="grid collection-items">
              {site.collectionItems[site.collectionTabs[active].label].map(([name, image]) => (
                <article key={name}>
                  <img loading="lazy" src={img(image)} alt="" />
                  <h3>{name}</h3>
                  <a href="#Contact">Ask about availability →</a>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
