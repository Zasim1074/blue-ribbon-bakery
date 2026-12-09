"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import {
  ArrowDown, ArrowUpRight, Check, ChevronLeft, ChevronRight, Clock3, MapPin,
  Minus, Plus, ShoppingBag, Sparkles, X,
} from "lucide-react";
import { gsap } from "gsap";
import Lenis from "lenis";

const HeroCakeScene = dynamic(() => import("./HeroCakeScene"), { ssr: false });



type Product = {
  id: string;
  name: string;
  description: string;
  category: "Cakes" | "Biscuits";
  image: string;
  gallery: string[];
  note: string;
};
type CartLine = {
  id: string;
  product: Product;
  quantity: number;
  customization: string;
};

const WHATSAPP_NUMBER = "919667860309";
const products: Product[] = [
  {
    id: "fruit-cake",
    name: "Fruit-topped celebration cake",
    description: "A celebration cake finished with cream, fruit and chocolate detailing, as seen in the bakery reference photo.",
    category: "Cakes",
    image: "/images/fruit-celebration-cake.jpg",
    gallery: [1, 2, 3, 4].map((n) => "/images/gallery/fruit-cake-0" + n + ".jpg"),
    note: "A centrepiece for the table",
  },
  {
    id: "cream-slices",
    name: "Cream cake selection",
    description: "A selection of cream cakes and slices photographed at the Blue Ribbon counter.",
    category: "Cakes",
    image: "/images/cream-cake-slices.jpg",
    gallery: [1, 2, 3, 4].map((n) => "/images/gallery/cream-cakes-0" + n + ".jpg"),
    note: "For the afternoon sweet tooth",
  },
  {
    id: "almond-biscuits",
    name: "Almond-topped biscuits",
    description: "Golden bakery biscuits finished with almonds, photographed at the counter.",
    category: "Biscuits",
    image: "/images/almond-biscuits.jpg",
    gallery: [1, 2, 3, 4].map((n) => "/images/gallery/almond-biscuits-0" + n + ".jpg"),
    note: "A classic with chai",
  },
  {
    id: "coconut-cookies",
    name: "Coconut-style cookies",
    description: "Golden, coconut-topped bakery cookies from the Blue Ribbon photo reference.",
    category: "Biscuits",
    image: "/images/coconut-cookies.jpg",
    gallery: [1, 2, 3, 4].map((n) => "/images/gallery/coconut-cookies-0" + n + ".jpg"),
    note: "Made for sharing",
  },
  {
    id: "chocolate-biscuits",
    name: "Chocolate-toned biscuits",
    description: "A tray of deeply golden, cocoa-coloured biscuits from the bakery shelf.",
    category: "Biscuits",
    image: "/images/chocolate-biscuits.jpg",
    gallery: [1, 2, 3, 4].map((n) => "/images/gallery/chocolate-biscuits-0" + n + ".jpg"),
    note: "A little something for later",
  },
  {
    id: "tea-time-cookies",
    name: "Tea-time cookies",
    description: "A bakery-counter favourite photographed among Blue Ribbon's biscuits and baked goods.",
    category: "Biscuits",
    image: "/images/tea-time-cookies.jpg",
    gallery: [1, 2, 3, 4].map((n) => "/images/gallery/tea-time-cookies-0" + n + ".jpg"),
    note: "A little pause with chai",
  },
];
const filters = ["Everything", "Cakes", "Biscuits"] as const;
type Filter = (typeof filters)[number];

function makeWhatsAppUrl(lines: CartLine[]) {
  const order = lines.map((line) => {
    const details = line.customization ? "\n  Custom request: " + line.customization : "";
    return "• " + line.product.name + " × " + line.quantity + details;
  }).join("\n");
  const message = [
    "Hello Blue Ribbon Bakery,",
    "",
    "I'd like to enquire about this order:",
    order,
    "",
    "Please confirm today's prices, ingredients/allergens, customisation options and availability.",
  ].join("\n");
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

export default function BakeryExperience() {
  const rootRef = useRef<HTMLElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);
  const orderPanelRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [activeFilter, setActiveFilter] = useState<Filter>("Everything");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [toast, setToast] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [customization, setCustomization] = useState("");
  const [modalQuantity, setModalQuantity] = useState(1);

  const cartCount = useMemo(() => cart.reduce((total, line) => total + line.quantity, 0), [cart]);
  const visibleProducts = useMemo(
    () => activeFilter === "Everything" ? products : products.filter((product) => product.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    let cancelled = false;
    let context: gsap.Context | undefined;
    let lenis: Lenis | undefined;
    let lenisFrame: ((time: number) => void) | undefined;
    const setupMotion = async () => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false });
        lenisRef.current = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        lenisFrame = (time: number) => lenis?.raf(time * 1000);
        gsap.ticker.add(lenisFrame);
        gsap.ticker.lagSmoothing(0);
      }
      context = gsap.context(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.utils.toArray<HTMLElement>(".reveal").forEach((element, index) => {
          gsap.fromTo(element,
            { autoAlpha: 0, y: 64, rotateX: 8, rotateY: index % 2 ? -5 : 5, z: -70, transformPerspective: 1100 },
            {
              autoAlpha: 1, y: 0, rotateX: 0, rotateY: 0, z: 0,
              duration: 1, ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            },
          );
        });

        gsap.to(".hero-orbit", {
          rotate: 45,
          scrollTrigger: { trigger: ".hero", start: "top top", end: "+=700", scrub: 1 },
        });

        gsap.to(".story-section__image", {
          yPercent: -9, rotateY: -7, rotateX: 2,
          scrollTrigger: { trigger: ".story-section", start: "top bottom", end: "bottom top", scrub: 1 },
        });
        gsap.to(".counter-story__photo--large", {
          yPercent: -12, rotateY: 8, rotateX: -3,
          scrollTrigger: { trigger: ".counter-story", start: "top bottom", end: "bottom top", scrub: 1 },
        });
        gsap.to(".counter-story__photo--small", {
          yPercent: 13, rotateY: -11, rotateX: 4,
          scrollTrigger: { trigger: ".counter-story", start: "top bottom", end: "bottom top", scrub: 1 },
        });
        gsap.to(".visit-card", {
          yPercent: -5, rotateX: 3,
          scrollTrigger: { trigger: ".visit-section", start: "top bottom", end: "bottom top", scrub: 1 },
        });
        gsap.utils.toArray<HTMLElement>(".product-card__image img").forEach((image) => {
          gsap.fromTo(image, { scale: 1.12, yPercent: -4 }, {
            scale: 1, yPercent: 4, ease: "none",
            scrollTrigger: { trigger: image.closest(".product-card"), start: "top bottom", end: "bottom top", scrub: 1 },
          });
        });
        gsap.to(".hero-spark", { y: -12, rotate: 9, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
        ScrollTrigger.create({
          trigger: document.body, start: "top top", end: "bottom bottom",
          onUpdate: (self) => gsap.set(".scroll-progress", { scaleX: self.progress }),
        });
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }, rootRef);
    };
    void setupMotion();
    return () => {
      cancelled = true;
      context?.revert();
      if (lenisFrame) gsap.ticker.remove(lenisFrame);
      lenis?.destroy();
      lenisRef.current = null;
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProduct && !dialog.open) {
      dialog.showModal();
      lenisRef.current?.stop();
      document.documentElement.classList.add("product-dialog-open");
    }
    if (!selectedProduct && dialog.open) {
      dialog.close();
      lenisRef.current?.start();
      document.documentElement.classList.remove("product-dialog-open");
    }
    return () => {
      if (!selectedProduct) {
        lenisRef.current?.start();
        document.documentElement.classList.remove("product-dialog-open");
      }
    };
  }, [selectedProduct]);

  const announce = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };

  const openProduct = (product: Product) => {
    setActiveImage(0);
    setLightboxOpen(false);
    setLightboxZoom(1);
    setCustomization("");
    setModalQuantity(1);
    setSelectedProduct(product);
  };

  const addToOrder = (
    product: Product,
    event: MouseEvent<HTMLButtonElement>,
    customRequest = "",
    quantity = 1,
  ) => {
    const card = event.currentTarget.closest(".product-card");
    const modal = event.currentTarget.closest(".product-modal");
    const image = modal?.querySelector<HTMLImageElement>(".product-modal__main-image img")
      ?? card?.querySelector<HTMLImageElement>(".product-card__image img");
    const target = cartButtonRef.current?.getBoundingClientRect();

    if (image && target && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const source = image.getBoundingClientRect();
      const flyer = image.cloneNode(true) as HTMLImageElement;
      Object.assign(flyer.style, {
        position: "fixed", zIndex: "2000", pointerEvents: "none",
        left: source.left + "px", top: source.top + "px",
        width: source.width + "px", height: source.height + "px",
        objectFit: "cover", borderRadius: "18px", margin: "0",
        transformOrigin: "center center",
      });
      document.body.appendChild(flyer);
      gsap.to(flyer, {
        duration: 0.82,
        left: target.left + target.width / 2 - 18,
        top: target.top + target.height / 2 - 18,
        width: 36, height: 36, rotation: 18, borderRadius: "50%",
        ease: "power3.inOut",
        onComplete: () => {
          flyer.remove();
          if (cartButtonRef.current) {
            gsap.fromTo(cartButtonRef.current, { scale: 1 }, {
              scale: 1.08, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out",
            });
          }
          const slipIcon = orderPanelRef.current?.querySelector<HTMLElement>(".order-panel__icon");
          if (slipIcon) gsap.fromTo(slipIcon, { scale: 1 }, { scale: 1.14, duration: 0.18, yoyo: true, repeat: 1 });
        },
      });
    }

    const normalizedRequest = customRequest.trim();
    const lineId = product.id + "|" + normalizedRequest;
    setCart((current) => {
      const existing = current.find((line) => line.id === lineId);
      if (existing) {
        return current.map((line) => line.id === lineId ? { ...line, quantity: line.quantity + quantity } : line);
      }
      return [...current, { id: lineId, product, quantity, customization: normalizedRequest }];
    });
    announce(product.name + " added to your order");
  };

  const changeQuantity = (lineId: string, change: number) => {
    setCart((current) => current
      .map((line) => line.id === lineId ? { ...line, quantity: line.quantity + change } : line)
      .filter((line) => line.quantity > 0));
  };

  const openOrder = () => orderPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  const closeMenu = () => setMobileMenuOpen(false);

  const handleTilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty("--tilt-x", ((0.5 - y) * 7) + "deg");
    event.currentTarget.style.setProperty("--tilt-y", ((x - 0.5) * 9) + "deg");
  };
  const resetTilt = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <main ref={rootRef} className="bakery-site">
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Blue Ribbon Bakery home">
          <span className="brand__mark" aria-hidden="true"><span /><span /></span>
          <span className="brand__wordmark"><strong>Blue Ribbon</strong><small>BAKERY · DARYAGANJ</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>
          {mobileMenuOpen ? <X size={21} /> : <span className="menu-lines"><i /><i /></span>}
        </button>
        <nav className={"main-nav " + (mobileMenuOpen ? "main-nav--open" : "")} aria-label="Main navigation">
          <a href="#story" onClick={closeMenu}>Our story</a>
          <a href="#menu" onClick={closeMenu}>The counter</a>
          <a href="#visit" onClick={closeMenu}>Find us</a>
        </nav>
        <div className="header-actions">
          <button className="header-cart" type="button" onClick={openOrder} ref={cartButtonRef}>
            <ShoppingBag size={16} strokeWidth={1.7} /><span>Your order</span><b key={cartCount} className="header-cart__count">{cartCount}</b>
          </button>
          <a className="button button--dark header-cta" href={"https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hello Blue Ribbon Bakery, I'd like to enquire about your cakes and bakery items.")} target="_blank" rel="noreferrer">
            Order direct <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero__grain" aria-hidden="true" />
        <div className="hero__copy">
          <p className="eyebrow"><span /> A neighbourhood bakery, with a little extra love</p>
          <h1><span className="hero-title-line hero-title-line--one">Good things</span><span className="hero-title-line hero-title-line--two">come <em>layered.</em></span></h1>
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
            <HeroCakeScene />
            <div className="hero-stage__label"><span className="hero-stage__label-star">✳</span><span>Something<br />to celebrate</span></div>
            <div className="hero-stage__stamp"><span>BLUE RIBBON</span><strong>Made<br />with care</strong><i>✳</i></div>
          </div>
          <svg className="hero-motion-arrows" viewBox="0 0 600 600" aria-hidden="true">
            <defs>
              <marker id="hero-arrow-tip" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8" fill="none" stroke="#B85E43" strokeWidth="1.4" />
              </marker>
            </defs>
            <path d="M88 180 C130 66 282 38 390 90" markerEnd="url(#hero-arrow-tip)" />
            <path d="M485 150 C560 245 550 372 475 440" markerEnd="url(#hero-arrow-tip)" />
            <path d="M410 520 C290 570 160 520 118 430" markerEnd="url(#hero-arrow-tip)" />
          </svg>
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
          <div className="story-section__image"><Image src="/images/blue-ribbon-storefront.webp" alt="Blue Ribbon Bakery's blue storefront and cake display, framed without the street foreground" fill sizes="(max-width: 800px) 90vw, 42vw" /></div>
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
          <p className="section-heading__aside">Open a product to see its photo gallery and send a personalised enquiry. Ask the team what is available today.</p>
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
                <button className="product-card__image" type="button" onClick={() => openProduct(product)} aria-label={"View " + product.name + " details"}>
                  <Image src={product.image} alt={product.name} fill sizes="(max-width: 650px) 90vw, (max-width: 1100px) 42vw, 28vw" />
                  <span className="product-card__index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="product-card__category">{product.category}</span>
                  <span className="product-card__quick-view">View details <ArrowUpRight size={13} /></span>
                </button>
                <div className="product-card__details">
                  <div><h3>{product.name}</h3><p>{product.description}</p></div>
                  <div className="product-card__meta"><span>{product.note}</span><span className="product-card__price">Price on request</span></div>
                  <div className="product-card__actions">
                    <button className="button button--outline product-card__details-button" type="button" onClick={() => openProduct(product)}>Details</button>
                    <button className="button button--dark product-card__add" type="button" onClick={(event) => addToOrder(product, event)}>Add to cart <Plus size={15} /></button>
                  </div>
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
              ) : cart.map((line) => (
                <div className="order-line" key={line.id}>
                  <div className="order-line__image"><Image src={line.product.image} alt="" fill sizes="44px" /></div>
                  <div className="order-line__copy"><strong>{line.product.name}</strong><span>{line.customization || "Price confirmed by bakery"}</span></div>
                  <div className="quantity-control" aria-label={"Quantity of " + line.product.name}>
                    <button type="button" aria-label={"Remove one " + line.product.name} onClick={() => changeQuantity(line.id, -1)}><Minus size={11} /></button>
                    <span>{line.quantity}</span>
                    <button type="button" aria-label={"Add one " + line.product.name} onClick={() => changeQuantity(line.id, 1)}><Plus size={11} /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-panel__total"><span>Items selected</span><strong>{cartCount.toString().padStart(2, "0")}</strong></div>
            <p className="order-panel__quote">Your total will be confirmed by the bakery.</p>
            <a className={cart.length ? "button button--gold order-submit" : "button button--gold order-submit order-submit--disabled"} href={cart.length ? makeWhatsAppUrl(cart) : undefined} target={cart.length ? "_blank" : undefined} rel={cart.length ? "noreferrer" : undefined} aria-disabled={!cart.length} onClick={(event) => { if (!cart.length) event.preventDefault(); }}>
              Send order enquiry <ArrowUpRight size={15} />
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
        <a className="button button--cream" href={"https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hello Blue Ribbon Bakery, I'd like to know more about today's cakes and bakery items.")} target="_blank" rel="noreferrer">Talk to the bakery <ArrowUpRight size={15} /></a>
      </section>

      <footer className="site-footer">
        <div className="site-footer__location" aria-label="Fresh from the counter, Daryaganj, Old Delhi">
          <span>Fresh from the counter</span>
          <i aria-hidden="true">✳</i>
          <span>Daryaganj, Old Delhi</span>
        </div>
        <a className="brand brand--footer" href="#home"><span className="brand__mark" aria-hidden="true"><span /><span /></span><span className="brand__wordmark"><strong>Blue Ribbon</strong><small>BAKERY · DARYAGANJ</small></span></a>
        <span className="site-footer__copyright">© 2026 Blue Ribbon Bakery. Concept website preview.</span>
        <a className="site-footer__top" href="#home">Back to top <ArrowUpRight size={13} /></a>
      </footer>

      <dialog
        ref={dialogRef}
        className="product-dialog"
        aria-label={selectedProduct ? selectedProduct.name + " details" : "Product details"}
        onClose={() => { setSelectedProduct(null); lenisRef.current?.start(); document.documentElement.classList.remove("product-dialog-open"); }}
        onCancel={() => { setSelectedProduct(null); lenisRef.current?.start(); document.documentElement.classList.remove("product-dialog-open"); }}
        onClick={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}
      >
        {selectedProduct && (
          <>
          <button
            className="product-dialog__product-nav product-dialog__product-nav--prev"
            type="button"
            aria-label="View previous product"
            onClick={() => {
              const index = products.findIndex((product) => product.id === selectedProduct.id);
              setSelectedProduct(products[(index - 1 + products.length) % products.length]);
              setActiveImage(0);
              setLightboxOpen(false);
              setLightboxZoom(1);
              setCustomization("");
              setModalQuantity(1);
            }}
          ><ChevronLeft size={17} strokeWidth={1.7} /></button>
          <button
            className="product-dialog__product-nav product-dialog__product-nav--next"
            type="button"
            aria-label="View next product"
            onClick={() => {
              const index = products.findIndex((product) => product.id === selectedProduct.id);
              setSelectedProduct(products[(index + 1) % products.length]);
              setActiveImage(0);
              setLightboxOpen(false);
              setLightboxZoom(1);
              setCustomization("");
              setModalQuantity(1);
            }}
          ><ChevronRight size={17} strokeWidth={1.7} /></button>
          <div className="product-modal" data-lenis-prevent>
            <div className="product-modal__topbar">
              <span>BLUE RIBBON / THE COUNTER</span>
              <span>PRODUCT DETAILS</span>
              <button type="button" aria-label="Close product details" onClick={() => setSelectedProduct(null)}><X size={19} /></button>
            </div>
            <div className="product-modal__body">
              <div className="product-modal__gallery">
                <div className="product-modal__main-image">
                  <button className="product-modal__zoom-trigger" type="button" onClick={() => { setLightboxZoom(1); setLightboxOpen(true); }} aria-label="Open full-size product photo">
                    <Image src={selectedProduct.gallery[activeImage]} alt={selectedProduct.name + " — photo " + (activeImage + 1)} fill sizes="(max-width: 760px) 90vw, 48vw" quality={95} priority />
                  </button>
                  <button className="product-modal__arrow product-modal__arrow--prev" type="button" aria-label="Previous product photo" onClick={() => setActiveImage((activeImage + 3) % 4)}><ChevronLeft size={18} /></button>
                  <button className="product-modal__arrow product-modal__arrow--next" type="button" aria-label="Next product photo" onClick={() => setActiveImage((activeImage + 1) % 4)}><ChevronRight size={18} /></button>
                </div>
                <div className="product-modal__thumbs" aria-label="Product photos">
                  {selectedProduct.gallery.map((src, index) => (
                    <button className={activeImage === index ? "product-modal__thumb product-modal__thumb--active" : "product-modal__thumb"} type="button" key={src} onClick={() => setActiveImage(index)} aria-label={"Show product photo " + (index + 1)} aria-pressed={activeImage === index}>
                      <Image src={src} alt="" fill sizes="100px" quality={90} />
                      <span>0{index + 1}</span>
                    </button>
                  ))}
                </div>
                <p className="product-modal__gallery-note">Select a photo to view it full-size. Use the zoom controls for a closer look.</p>
              </div>

              <div className="product-modal__content">
                <div className="product-modal__eyebrow"><span /> {selectedProduct.category} / BLUE RIBBON</div>
                <h2>{selectedProduct.name}</h2>
                <p className="product-modal__description">{selectedProduct.description}</p>
                <div className="product-modal__price-row">
                  <div><small>PRICE</small><strong>Price on request</strong></div>
                  <span><Check size={13} /> Final quote confirmed by the bakery before payment</span>
                </div>

                <div className="product-modal__secret">
                  <span className="product-modal__section-kicker">A LITTLE RECIPE SECRET</span>
                  <p>Some things are best discovered one bite at a time. Ask us about ingredients or allergens before placing your order.</p>
                </div>

                <label className="product-modal__custom-label" htmlFor="product-custom-request">
                  Make it yours <span>OPTIONAL REQUEST</span>
                </label>
                <textarea
                  id="product-custom-request"
                  value={customization}
                  onChange={(event) => setCustomization(event.target.value)}
                  placeholder={selectedProduct.category === "Cakes" ? "Preferred weight, occasion, message on the cake, dietary needs…" : "Preferred pack size, quantity, dietary needs or other request…"}
                  rows={3}
                />
                <p className="product-modal__custom-note">Your request is sent to the bakery for confirmation. Availability and customisation are not guaranteed until they reply.</p>

                <div className="product-modal__buy-row">
                  <div className="product-modal__quantity">
                    <button type="button" aria-label="Decrease quantity" onClick={() => setModalQuantity((q) => Math.max(1, q - 1))}><Minus size={13} /></button>
                    <span>{modalQuantity.toString().padStart(2, "0")}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => setModalQuantity((q) => Math.min(20, q + 1))}><Plus size={13} /></button>
                  </div>
                  <button className="button button--dark product-modal__add" type="button" onClick={(event) => {
                    addToOrder(selectedProduct, event, customization, modalQuantity);
                    setSelectedProduct(null);
                  }}>
                    Add to cart <ShoppingBag size={16} />
                  </button>
                </div>
                <div className="product-modal__fineprint"><Sparkles size={13} /> No payment is taken here. The bakery confirms the final order on WhatsApp.</div>
              </div>
            </div>
            {lightboxOpen && (
              <div className="product-lightbox" role="dialog" aria-modal="true" aria-label="Full-size product photo" onClick={(event) => { if (event.target === event.currentTarget) setLightboxOpen(false); }}>
                <div className="product-lightbox__toolbar">
                  <span>{selectedProduct.name} · PHOTO 0{activeImage + 1}</span>
                  <div className="product-lightbox__controls">
                    <button type="button" aria-label="Zoom out" onClick={() => setLightboxZoom((zoom) => Math.max(.5, +(zoom - .25).toFixed(2)))}><Minus size={17} /></button>
                    <span>{Math.round(lightboxZoom * 100)}%</span>
                    <button type="button" aria-label="Zoom in" onClick={() => setLightboxZoom((zoom) => Math.min(3, +(zoom + .25).toFixed(2)))}><Plus size={17} /></button>
                    <button type="button" aria-label="Reset zoom" onClick={() => setLightboxZoom(1)}>Reset</button>
                    <button type="button" aria-label="Close full-size photo" onClick={() => setLightboxOpen(false)}><X size={19} /></button>
                  </div>
                </div>
                <div className="product-lightbox__viewport">
                  <Image src={selectedProduct.gallery[activeImage]} alt={selectedProduct.name + " full-size photo " + (activeImage + 1)} fill unoptimized sizes="100vw" style={{ transform: "scale(" + lightboxZoom + ")" }} draggable={false} />
                </div>
              </div>
            )}
          </div>
          </>
        )}
      </dialog>

      <div className={toast ? "toast toast--visible" : "toast"} role="status" aria-live="polite"><span><Check size={14} /></span>{toast}</div>
      <div className="mobile-order-bar"><button type="button" onClick={openOrder}><span><ShoppingBag size={16} /> Your selection</span><strong>{cartCount} {cartCount === 1 ? "item" : "items"} <ArrowUpRight size={14} /></strong></button></div>
    </main>
  );
}
