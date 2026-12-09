"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import {
  ArrowDown, ArrowUpRight, Check, Clock3, MapPin, Minus, Plus,
  ShoppingBag, Sparkles, X,
} from "lucide-react";
import { gsap } from "gsap";

type Product = {
  id: string;
  name: string;
  description: string;
  category: "Cakes" | "Biscuits" | "From the counter";
  image: string;
  note: string;
};
type CartLine = { product: Product; quantity: number };

const WHATSAPP_NUMBER = "919667860309";
const products: Product[] = [
  { id: "fruit-cake", name: "Fruit-topped celebration cake", description: "A generous cream cake finished with fruit and a little flourish.", category: "Cakes", image: "/images/fruit-celebration-cake.jpg", note: "A centrepiece for the table" },
  { id: "cream-slices", name: "Cream cake selection", description: "A tempting selection of soft, layered cake slices from the counter.", category: "Cakes", image: "/images/cream-cake-slices.jpg", note: "For the afternoon sweet tooth" },
  { id: "cake-counter", name: "The cake counter", description: "A peek at the cakes and slices waiting in the display.", category: "From the counter", image: "/images/cake-display.jpg", note: "Ask what's available today" },
  { id: "almond-biscuits", name: "Almond-topped biscuits", description: "Golden bakery biscuits finished with almonds.", category: "Biscuits", image: "/images/almond-biscuits.jpg", note: "A classic with chai" },
  { id: "coconut-cookies", name: "Coconut-style cookies", description: "A generous tray of golden, coconut-topped bakery cookies.", category: "Biscuits", image: "/images/coconut-cookies.jpg", note: "Made for sharing" },
  { id: "chocolate-biscuits", name: "Chocolate-toned biscuits", description: "Deeply golden, cocoa-coloured biscuits from the bakery shelf.", category: "Biscuits", image: "/images/chocolate-biscuits.jpg", note: "A little something for later" },
];
const filters = ["Everything", "Cakes", "Biscuits", "From the counter"] as const;
type Filter = (typeof filters)[number];

function makeWhatsAppUrl(lines: CartLine[]) {
  const order = lines.map(({ product, quantity }) => `• ${product.name} × ${quantity}`).join("\n");
  const message = [
    "Hello Blue Ribbon Bakery,", "",
    "I'd like to enquire about these items:", order, "",
    "Could you please share today's prices and availability?",
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function BakeryExperience() {
  const rootRef = useRef<HTMLElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);
  const orderPanelRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<Filter>("Everything");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [toast, setToast] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = useMemo(() => cart.reduce((total, line) => total + line.quantity, 0), [cart]);
  const visibleProducts = useMemo(
    () => activeFilter === "Everything" ? products : products.filter((product) => product.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    let cancelled = false;
    let context: gsap.Context | undefined;
    const setupMotion = async () => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
          gsap.fromTo(element, { autoAlpha: 0, y: 34 }, {
            autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });
        gsap.to(".hero-orbit", { rotate: 360, duration: 48, ease: "none", repeat: -1 });
        gsap.to(".hero-spark", { y: -12, rotate: 9, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
        ScrollTrigger.create({
          trigger: document.body, start: "top top", end: "bottom bottom",
          onUpdate: (self) => gsap.set(".scroll-progress", { scaleX: self.progress }),
        });
      }, rootRef);
    };
    void setupMotion();
    return () => { cancelled = true; context?.revert(); };
  }, []);

  const announce = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const addToOrder = (product: Product, event: MouseEvent<HTMLButtonElement>) => {
    const image = event.currentTarget.closest(".product-card")?.querySelector<HTMLImageElement>(".product-card__image img");
    const slipTarget = orderPanelRef.current?.querySelector<HTMLElement>(".order-panel__icon");
    const slipRect = slipTarget?.getBoundingClientRect();
    const visibleSlip = Boolean(slipRect && slipRect.top < window.innerHeight && slipRect.bottom > 0);
    const target = visibleSlip ? slipRect : cartButtonRef.current?.getBoundingClientRect();
    if (image && target && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const source = image.getBoundingClientRect();
      const flyer = image.cloneNode(true) as HTMLImageElement;
      Object.assign(flyer.style, {
        position: "fixed", zIndex: "1000", pointerEvents: "none",
        left: `${source.left}px`, top: `${source.top}px`,
        width: `${source.width}px`, height: `${source.height}px`,
        objectFit: "cover", borderRadius: "18px", margin: "0",
        transformOrigin: "center center",
      });
      document.body.appendChild(flyer);
      gsap.to(flyer, {
        duration: 0.78, left: target.left + target.width / 2 - 18,
        top: target.top + target.height / 2 - 18, width: 36, height: 36,
        rotation: 16, borderRadius: "50%", ease: "power3.inOut",
        onComplete: () => {
          flyer.remove();
          if (visibleSlip && slipTarget) {
            gsap.fromTo(slipTarget, { scale: 1 }, { scale: 1.16, duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out" });
          }
        },
      });
    }
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id);
      if (existing) return current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line);
      return [...current, { product, quantity: 1 }];
    });
    announce(`${product.name} added to your order`);
  };

  const changeQuantity = (productId: string, change: number) => {
    setCart((current) => current
      .map((line) => line.product.id === productId ? { ...line, quantity: line.quantity + change } : line)
      .filter((line) => line.quantity > 0));
  };
  const openOrder = () => orderPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  const handleTilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 8}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 10}deg`);
  };
  const resetTilt = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <main ref={rootRef} className="bakery-site">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="announcement">
        <span className="announcement__dot" /><span>Fresh from the counter</span>
        <span className="announcement__divider">✳</span><span>Daryaganj, Old Delhi</span>
        <a href="#visit">Find the bakery <ArrowUpRight size={12} /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Blue Ribbon Bakery home">
          <span className="brand__mark" aria-hidden="true"><span /><span /></span>
          <span className="brand__wordmark"><strong>Blue Ribbon</strong><small>BAKERY · DARYAGANJ</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>
          {mobileMenuOpen ? <X size={21} /> : <span className="menu-lines"><i /><i /></span>}
        </button>
        <nav className={`main-nav ${mobileMenuOpen ? "main-nav--open" : ""}`} aria-label="Main navigation">
          <a href="#story" onClick={closeMenu}>Our story</a><a href="#menu" onClick={closeMenu}>The counter</a><a href="#visit" onClick={closeMenu}>Find us</a>
        </nav>
        <div className="header-actions">
          <button className="header-cart" type="button" onClick={openOrder} ref={cartButtonRef}>
            <ShoppingBag size={16} strokeWidth={1.7} /><span>Your order</span><b>{cartCount}</b>
          </button>
          <a className="button button--dark header-cta" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Blue Ribbon Bakery, I'd like to enquire about your cakes and bakery items.")}`} target="_blank" rel="noreferrer">
            Order direct <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero__grain" aria-hidden="true" />
        <div className="hero__copy">
          <p className="eyebrow"><span /> A neighbourhood bakery, with a little extra love</p>
          <h1>Good things<br />come <em>layered.</em></h1>
          <p className="hero__description">Cakes for the big moments. Biscuits for the everyday ones. A familiar stop for something sweet in the heart of Daryaganj.</p>
          <div className="hero__actions">
            <a className="button button--dark" href="#menu">Explore the counter <ArrowUpRight size={15} /></a>
            <a className="text-link" href="#story">A little about us <ArrowDown size={14} /></a>
          </div>
          <div className="hero__footnote"><span className="hero__footnote-line" /><span>Made to be shared, one slice at a time.</span></div>
        </div>
        <div className="hero__visual">
          <div className="hero-orbit" aria-hidden="true"><span className="hero-orbit__dot" /><span className="hero-orbit__star">✳</span></div>
          <div className="hero-stage" onPointerMove={handleTilt} onPointerLeave={resetTilt}>
            <div className="hero-stage__backdrop" />
            <div className="hero-stage__image">
              <Image src="/images/fruit-celebration-cake.jpg" alt="Fruit-topped celebration cake from Blue Ribbon Bakery" fill priority sizes="(max-width: 800px) 86vw, 46vw" />
            </div>
            <div className="hero-stage__label"><span className="hero-stage__label-star">✳</span><span>Something<br />to celebrate</span></div>
            <div className="hero-stage__stamp"><span>BLUE RIBBON</span><strong>Made<br />with care</strong><i>✳</i></div>
          </div>
          <div className="hero-spark" aria-hidden="true">✳</div>
          <div className="hero__image-caption"><span>01 / THE CELEBRATION CAKE</span><span>From our counter</span></div>
        </div>
        <a className="hero__scroll" href="#story" aria-label="Scroll to discover"><span>Scroll to discover</span><ArrowDown size={15} /></a>
      </section>

      <section className="intro-strip" aria-label="Bakery highlights">
        <div><span>01</span><strong>Made for moments</strong></div><i>✳</i>
        <div><span>02</span><strong>Everyday favourites</strong></div><i>✳</i>
        <div><span>03</span><strong>Order direct</strong></div><i>✳</i>
        <div><span>04</span><strong>Old Delhi roots</strong></div>
      </section>

      <section className="story-section section-pad" id="story">
        <div className="story-section__image-wrap reveal">
          <div className="story-section__image"><Image src="/images/blue-ribbon-storefront.jpg" alt="Blue Ribbon Bakery's blue storefront in Daryaganj" fill sizes="(max-width: 800px) 90vw, 42vw" /></div>
          <span className="story-section__image-note">A familiar blue sign in Daryaganj</span><span className="story-section__seal">✳</span>
        </div>
        <div className="story-section__copy reveal">
          <p className="eyebrow"><span /> A little about Blue Ribbon</p>
          <h2>From our counter<br />to <em>your table.</em></h2>
          <p>Some things are best kept simple: a cake chosen for a birthday, a box of biscuits for the journey home, or a sweet treat picked up just because.</p>
          <p>Blue Ribbon Bakery is part of the Daryaganj neighbourhood. This little corner of the internet makes it easier to discover the counter and get in touch with the bakery directly.</p>
          <a className="text-link text-link--dark" href="#menu">Take a look around <ArrowUpRight size={15} /></a>
          <div className="story-section__signature"><span className="signature-mark">BR</span><span><strong>Blue Ribbon Bakery</strong><small>DARYAGANJ · NEW DELHI</small></span></div>
        </div>
      </section>

      <section className="menu-section section-pad" id="menu">
        <div className="section-heading reveal">
          <div><p className="eyebrow"><span /> A few favourites from the counter</p><h2>Take your <em>pick.</em></h2></div>
          <p className="section-heading__aside">A small preview of the bakery&apos;s cakes and biscuits. Ask the team what&apos;s available today.</p>
        </div>
        <div className="filter-row reveal" role="group" aria-label="Filter bakery items">
          <div className="filter-row__tabs">
            {filters.map((filter) => <button className={activeFilter === filter ? "filter-chip filter-chip--active" : "filter-chip"} type="button" key={filter} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</button>)}
          </div>
          <span className="filter-row__count">{visibleProducts.length.toString().padStart(2, "0")} ITEMS</span>
        </div>
        <div className="shop-layout">
          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <article className="product-card reveal" key={product.id}>
                <div className="product-card__image">
                  <Image src={product.image} alt={product.name} fill sizes="(max-width: 650px) 90vw, (max-width: 1100px) 42vw, 28vw" />
                  <span className="product-card__index">{String(index + 1).padStart(2, "0")}</span><span className="product-card__category">{product.category}</span>
                </div>
                <div className="product-card__details">
                  <div><h3>{product.name}</h3><p>{product.description}</p></div>
                  <div className="product-card__meta"><span>{product.note}</span><span className="product-card__price">Price on request</span></div>
                  <button className="add-button" type="button" onClick={(event) => addToOrder(product, event)}>Add to your order <Plus size={15} /></button>
                </div>
              </article>
            ))}
          </div>

          <aside className="order-panel reveal" id="your-order" ref={orderPanelRef}>
            <div className="order-panel__top"><span className="order-panel__eyebrow">A little something for you</span><span className="order-panel__number">BR — 01</span></div>
            <div className="order-panel__heading"><span className="order-panel__icon"><ShoppingBag size={18} /></span><h3>Your<br /><em>order slip.</em></h3></div>
            <p className="order-panel__hint">Add a few favourites and send your selection straight to the bakery.</p>
            <div className="order-lines" aria-live="polite">
              {cart.length === 0 ? (
                <div className="order-empty"><span className="order-empty__illustration">✳</span><strong>Your order starts here.</strong><span>Choose something from the counter to add it to your slip.</span></div>
              ) : cart.map(({ product, quantity }) => (
                <div className="order-line" key={product.id}>
                  <div className="order-line__image"><Image src={product.image} alt="" fill sizes="44px" /></div>
                  <div className="order-line__copy"><strong>{product.name}</strong><span>Price on request</span></div>
                  <div className="quantity-control" aria-label={`Quantity of ${product.name}`}>
                    <button type="button" aria-label={`Remove one ${product.name}`} onClick={() => changeQuantity(product.id, -1)}><Minus size={11} /></button>
                    <span>{quantity}</span>
                    <button type="button" aria-label={`Add one ${product.name}`} onClick={() => changeQuantity(product.id, 1)}><Plus size={11} /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-panel__total"><span>Items selected</span><strong>{cartCount.toString().padStart(2, "0")}</strong></div>
            <a className={cart.length ? "button button--gold order-submit" : "button button--gold order-submit order-submit--disabled"} href={cart.length ? makeWhatsAppUrl(cart) : undefined} target={cart.length ? "_blank" : undefined} rel={cart.length ? "noreferrer" : undefined} aria-disabled={!cart.length} onClick={(event) => { if (!cart.length) event.preventDefault(); }}>
              Send enquiry on WhatsApp <ArrowUpRight size={15} />
            </a>
            <button className="order-clear" type="button" onClick={() => setCart([])} disabled={!cart.length}>Clear selection</button>
            <div className="order-panel__foot"><Sparkles size={13} /><span>We&apos;ll confirm pricing and availability with you.</span></div>
          </aside>
        </div>
      </section>

      <section className="counter-story">
        <div className="counter-story__copy reveal">
          <p className="eyebrow eyebrow--light"><span /> A closer look</p>
          <h2>The good stuff<br />is <em>on the shelf.</em></h2>
          <p>From layered cakes to the biscuits you reach for with chai, there&apos;s always something worth taking home.</p>
          <a className="button button--cream" href="#menu">Browse the counter <ArrowUpRight size={15} /></a>
        </div>
        <div className="counter-story__gallery reveal">
          <div className="counter-story__photo counter-story__photo--large"><Image src="/images/bakery-counter.jpg" alt="Biscuits and baked goods displayed at Blue Ribbon Bakery" fill sizes="(max-width: 800px) 80vw, 38vw" /></div>
          <div className="counter-story__photo counter-story__photo--small"><Image src="/images/tea-time-cookies.jpg" alt="A tray of bakery cookies" fill sizes="(max-width: 800px) 45vw, 19vw" /></div>
          <span className="counter-story__gallery-caption">A few things from the display</span>
        </div>
        <span className="counter-story__decor" aria-hidden="true">BR</span>
      </section>

      <section className="visit-section section-pad" id="visit">
        <div className="visit-section__heading reveal">
          <p className="eyebrow"><span /> Come say hello</p><h2>Find your way<br />to <em>Blue Ribbon.</em></h2>
          <p>For a cake, a biscuit tin, or just a quick question — the bakery is a message away.</p>
        </div>
        <div className="visit-card reveal">
          <div className="visit-card__top"><span className="visit-card__monogram">BR</span><span className="visit-card__label">THE BAKERY</span></div>
          <div className="visit-card__details">
            <div className="visit-detail"><MapPin size={17} /><div><small>FIND US</small><strong>Ansari Road, Daryaganj<br />Old Delhi, New Delhi 110002</strong></div></div>
            <div className="visit-detail"><Clock3 size={17} /><div><small>WHEN TO VISIT</small><strong>Get in touch for today&apos;s timings</strong></div></div>
          </div>
          <div className="visit-card__actions">
            <a className="button button--dark" href="https://www.google.com/maps/search/?api=1&query=Blue+Ribbon+Bakery+Ansari+Road+Daryaganj+New+Delhi" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a>
            <a className="button button--outline" href="tel:+919667860309">Call the bakery</a>
          </div>
          <span className="visit-card__corner" aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="closing-cta">
        <div className="closing-cta__ornament" aria-hidden="true">✳</div>
        <p className="eyebrow eyebrow--light"><span /> Something sweet is just around the corner</p>
        <h2>Make room<br />for <em>one more.</em></h2>
        <a className="button button--cream" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Blue Ribbon Bakery, I'd like to know more about today's cakes and bakery items.")}`} target="_blank" rel="noreferrer">Talk to the bakery <ArrowUpRight size={15} /></a>
      </section>

      <footer className="site-footer">
        <a className="brand brand--footer" href="#home"><span className="brand__mark" aria-hidden="true"><span /><span /></span><span className="brand__wordmark"><strong>Blue Ribbon</strong><small>BAKERY · DARYAGANJ</small></span></a>
        <span className="site-footer__copyright">© 2026 Blue Ribbon Bakery. Concept website preview.</span>
        <a className="site-footer__top" href="#home">Back to top <ArrowUpRight size={13} /></a>
      </footer>

      <div className={toast ? "toast toast--visible" : "toast"} role="status" aria-live="polite"><span><Check size={14} /></span>{toast}</div>
      <div className="mobile-order-bar"><button type="button" onClick={openOrder}><span><ShoppingBag size={16} /> Your selection</span><strong>{cartCount} {cartCount === 1 ? "item" : "items"} <ArrowUpRight size={14} /></strong></button></div>
    </main>
  );
}
