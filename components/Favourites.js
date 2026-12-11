import { products } from "../data/site";
import ProductGrid from "./ProductGrid";

export default function Favourites({ fav, activeSection, reduceMotion, heart, openCake, add }) {
  return (
        <section
          id="Favourites"
          hidden={!fav.length && activeSection !== "Favourites"}
          className="band"
        >
          <h2>Saved Favourites</h2>
          {fav.length ? (
            <ProductGrid items={products.filter((p) => fav.includes(p[0]))} reduceMotion={reduceMotion} fav={fav} heart={heart} openCake={openCake} add={add} />
          ) : (
            <p>Tap the heart on a cake to save it here.</p>
          )}
        </section>
  );
}
