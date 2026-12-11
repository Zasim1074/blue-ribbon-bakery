import { motion } from "motion/react";
import Icon from "./Icon";

export default function Header({ reduceMotion, scrollYProgress, menu, U, M, nav, count }) {
  function home(event) {
    if (window.location.pathname === "/") {
      event.preventDefault();
      window.history.replaceState(window.history.state, "", "/");
      window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
      U(false);
    }
  }
  return (
      <header>
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="scroll-progress"
            style={{ scaleX: scrollYProgress }}
          />
        )}
        <a className="brand" href="/" onClick={home}>
          <img src="/images/logo.png" alt="" />
          <span>
            Blue Ribbon Bakery
          </span>
        </a>
        <nav className={menu ? "open" : ""}>
          {[["Home", "Home"], ["About", "About"], ["Shop", "Cakes"], ["Custom Cake", "Custom"], ["Contact", "Contact"]].map(([label, target]) => (
            <a key={target} href={target === "Home" ? "/" : "/#" + target} onClick={target === "Home" ? home : () => U(false)}>
              {label}
            </a>
          ))}
        </nav>
        <aside>
          {[
            ["search", "Search"],
            ["heart", "Wishlist"],
            ["bag", "Cart"],
            ["user", "Login"],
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
                    : icon === "user"
                      ? M("login")
                      : nav(icon === "heart" ? "Favourites" : label)
              }
            >
              <Icon name={icon} />
              {icon === "bag" && count > 0 && <sup>{count}</sup>}
              <span>{label}</span>
            </button>
          ))}
        </aside>
      </header>
  );
}
