import { useEffect, useState } from "react";
import { products, categories } from "../data/site";
import { go } from "../lib/storefront";
import useStorefrontMotion from "./useStorefrontMotion";
import useDialog from "./useDialog";

export default function useStorefront() {
  const [selected, selectProduct] = useState(products[0][0]),
    [category, setCategory] = useState("All cakes"),
    [modal, M] = useState(""),
    [menu, U] = useState(false),
    [cart, C] = useState([]),
    [fav, F] = useState([]),
    [ready, B] = useState(false),
    [size, S] = useState(1),
    [qty, Q] = useState(1),
    [note, N] = useState(""),
    [query, Y] = useState(""),
    [pickup, P] = useState(false),
    [order, O] = useState(null),
    [coupon, K] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [view, setView] = useState(0);
  const { reduceMotion, scrollYProgress } = useStorefrontMotion(category, query);
  const dialog = useDialog(modal, reduceMotion);
  function openCake(id) {
    selectProduct(id);
    setView(0);
    S(1);
    Q(1);
    N("");
    M("product");
  }
  useEffect(() => {
    function sync() {
      let target;
      try {
        target = decodeURIComponent(location.hash.slice(1));
      } catch {
        return;
      }
      if (target.startsWith("cake/")) {
        const id = target.slice(5);
        if (products.some((p) => p[0] === id)) {
          openCake(id);
          return;
        }
        target = "Shop";
      }
      if (categories[target]) {
        setCategory(target);
        target = "Shop";
      }
      setActiveSection(target);
      M("");
      U(false);
      if (target)
        requestAnimationFrame(() =>
          document.getElementById(target)?.scrollIntoView(),
        );
    }
    sync();
    try {
      C(JSON.parse(localStorage.cart || "[]"));
      F(JSON.parse(localStorage.bakeryFav || "[]"));
    } catch {}
    B(true);
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (ready) {
      localStorage.cart = JSON.stringify(cart);
      localStorage.bakeryFav = JSON.stringify(fav);
    }
  }, [ready, cart, fav]);
  const total = cart.reduce((s, l) => s + l.qty * l.price, 0),
    count = cart.reduce((s, l) => s + l.qty, 0);
  const nav = (r) => {
    M("");
    U(false);
    go(r);
  };
  const heart = (id) =>
    F((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  const product = (id) => products.find((p) => p[0] === id);
  const current = product(selected);
  function add(p, variant, quantity, message) {
    const key = JSON.stringify([p[0], variant, message]),
      price = (p[2] * (variant + 1)) / 2;
    C((old) =>
      old.some((l) => l.key === key)
        ? old.map((l) => (l.key === key ? { ...l, qty: l.qty + quantity } : l))
        : [
            ...old,
            {
              key,
              id: p[0],
              size: variant,
              price: Math.round(price),
              qty: quantity,
              note: message,
            },
          ],
    );
    M("cart");
  }
  return { selected, setCategory, modal, M, menu, U, cart, C, fav, size, S, qty, Q, note, N, Y, pickup, P, order, O, coupon, K, activeSection, view, setView, dialog, reduceMotion, scrollYProgress, openCake, total, count, nav, heart, product, current, add };
}
