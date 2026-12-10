import { motion } from "motion/react";
import Icon from "./Icon";
import { img } from "../lib/storefront";

export default function Header({ reduceMotion, scrollYProgress, menu, U, M, nav, count }) {
  return (
      <header>
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="scroll-progress"
            style={{ scaleX: scrollYProgress }}
          />
        )}
        <a className="brand" href="#Home">
          <img src={img("bow")} alt="" />
          <span>
            Blue Ribbon
            <br />
            Bakery
          </span>
        </a>
        <nav className={menu ? "open" : ""}>
          {["Home", "Shop", "Cakes", "About", "Contact"].map((x) => (
            <a key={x} href={"#" + x} onClick={() => U(false)}>
              {x}
            </a>
          ))}
        </nav>
        <aside>
          {[
            ["search", "Search"],
            ["heart", "Favourites"],
            ["bag", "Cart"],
            ["menu", "Menu"],
          ].map(([icon, label]) => (
            <button
              key={icon}
              className={icon}
              aria-label={label}
              onClick={() =>
                icon === "menu"
                  ? U(!menu)
                  : icon === "bag"
                    ? M("cart")
                    : nav(label)
              }
            >
              <Icon name={icon} />
              {icon === "bag" && count > 0 && <sup>{count}</sup>}
            </button>
          ))}
        </aside>
      </header>
  );
}
