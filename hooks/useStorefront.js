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
  const [editingKey, setEditingKey] = useState(null);
  const [view, setView] = useState(0);
  const { reduceMotion, scrollYProgress } = useStorefrontMotion(category, query);
  const dialog = useDialog(modal, reduceMotion);
  function openCake(id) {
    setEditingKey(null);
    selectProduct(id);
    setView(0);
    S(1);
    Q(1);
    N("");
    M("product");
  }
  function editCake(item) {
    selectProduct(item.id);
    setEditingKey(item.key);
    setView(0);
    S(item.size);
    Q(item.qty);
    N(item.note || "");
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
      if (target === "Home") {
        window.scrollTo({ top: 0, behavior: "instant" });
      } else if (target)
        requestAnimationFrame(() =>
          document.getElementById(target)?.scrollIntoView(),
        );
    }
    sync();
    function scrollToInitialMenu() {
      if (location.pathname === "/" && location.hash === "#Cakes") {
        document.getElementById("Cakes")?.scrollIntoView({ behavior: "instant" });
      }
    }
    if (document.readyState === "complete") {
      requestAnimationFrame(scrollToInitialMenu);
    } else {
      window.addEventListener("load", scrollToInitialMenu, { once: true });
    }
    try {
      C(JSON.parse(localStorage.cart || "[]"));
      F(JSON.parse(localStorage.bakeryFav || "[]"));
    } catch {}
    B(true);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("load", scrollToInitialMenu);
    };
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
    if (r === "Cart" || r === "Checkout") {
      window.location.assign(r === "Cart" ? "/cart" : "/checkout");
    } else if (window.location.pathname !== "/" && r !== "OrderPreview") {
      window.location.assign(`/#${encodeURIComponent(r)}`);
    } else {
      go(r);
    }
  };
  const heart = (id) =>
    F((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  const product = (id) => products.find((p) => p[0] === id);
  const current = product(selected);
  function add(p, variant, quantity, message) {
    const key = JSON.stringify([p[0], variant, message]),
      price = (p[2] * (variant + 1)) / 2;
    C((old) => {
      const remaining = editingKey === null ? old : old.filter((l) => l.key !== editingKey);
      return remaining.some((l) => l.key === key)
        ? remaining.map((l) => (l.key === key ? { ...l, qty: l.qty + quantity } : l))
        : [
            ...remaining,
            {
              key,
              id: p[0],
              size: variant,
              price: Math.round(price),
              qty: quantity,
              note: message,
            },
          ];
    });
    M(editingKey === null ? "cart" : "");
    setEditingKey(null);
  }
  return { selected, setCategory, modal, M, menu, U, cart, C, fav, size, S, qty, Q, note, N, Y, pickup, P, order, O, coupon, K, activeSection, view, setView, dialog, reduceMotion, scrollYProgress, openCake, editCake, editingKey, total, count, nav, heart, product, current, add };
}
