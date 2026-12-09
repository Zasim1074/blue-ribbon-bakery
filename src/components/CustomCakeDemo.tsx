"use client";

import Image from "next/image";
import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, CakeSlice, Check, ChevronLeft, ChevronRight,
  Clock3, Gift, Heart, MapPin, Minus, Plus, Search, ShoppingBag,
  Sparkles, Star, Truck, X,
} from "lucide-react";

type Product = {
  id: string;
  name: string;
  description: string;
  category: "Cakes" | "Biscuits";
  image: string;
  gallery: string[];
  price: number;
  weight: string;
  note: string;
};

type CartLine = { id: string; product: Product; quantity: number; customization: string };

const WHATSAPP_NUMBER = "919667860309";
const INSTAGRAM_URL = "https://www.instagram.com/blueribbonbakery7/?hl=en";

const products: Product[] = [
  {
    id: "celebration-cake",
    name: "Fresh fruit celebration cake",
    description: "A soft, generous centrepiece finished with cream and seasonal fruit.",
    category: "Cakes",
    image: "/images/demo/celebration-cake.png",
    gallery: ["/images/demo/celebration-cake.png", "/images/fruit-celebration-cake.jpg", "/images/gallery/fruit-cake-02.jpg", "/images/gallery/fruit-cake-03.jpg"],
    price: 1099,
    weight: "1 kg",
    note: "For the big moment",
  },
  {
    id: "chocolate-cake",
    name: "Classic chocolate cake",
    description: "Rich chocolate layers with a smooth ganache finish and a little ceremony.",
    category: "Cakes",
    image: "/images/demo/chocolate-cake.png",
    gallery: ["/images/demo/chocolate-cake.png", "/images/gallery/cream-cakes-01.jpg", "/images/gallery/cream-cakes-03.jpg", "/images/gallery/cream-cakes-05.jpg"],
    price: 899,
    weight: "1 kg",
    note: "A timeless favourite",
  },
  {
    id: "cream-cake",
    name: "Cream cake selection",
    description: "A light, celebratory cake for the table, the candles, and the photographs after.",
    category: "Cakes",
    image: "/images/cream-cake-slices.jpg",
    gallery: ["/images/cream-cake-slices.jpg", "/images/gallery/cream-cakes-02.jpg", "/images/gallery/cream-cakes-04.jpg", "/images/gallery/cream-cakes-05.jpg"],
    price: 799,
    weight: "500 g",
    note: "For the afternoon sweet tooth",
  },
  {
    id: "tea-time-biscuits",
    name: "Tea-time biscuit box",
    description: "Golden almond, coconut and chocolate biscuits gathered for sharing.",
    category: "Biscuits",
    image: "/images/demo/tea-time-biscuits.png",
    gallery: ["/images/demo/tea-time-biscuits.png", "/images/almond-biscuits.jpg", "/images/coconut-cookies.jpg", "/images/chocolate-biscuits.jpg"],
    price: 299,
    weight: "300 g",
    note: "Made for chai",
  },
];

const occasions = [
  { label: "Birthday", detail: "One more candle", image: "/images/demo/celebration-cake.png" },
  { label: "Anniversary", detail: "A little more love", image: "/images/cream-cake-slices.jpg" },
  { label: "Wedding", detail: "The table's centrepiece", image: "/images/demo/chocolate-cake.png" },
  { label: "Just because", detail: "The best kind of reason", image: "/images/demo/tea-time-biscuits.png" },
];

function whatsappUrl(lines: CartLine[]) {
  const message = [
    "Hello Blue Ribbon Bakery,",
    "",
    "I'd like to enquire about:",
    ...lines.map((line) => `• ${line.product.name} × ${line.quantity}${line.customization ? `\n  Note: ${line.customization}` : ""}`),
    "",
    "Please confirm availability, price, ingredients/allergens and lead time.",
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function CustomCakeDemo() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [customization, setCustomization] = useState("");
  const [modalQuantity, setModalQuantity] = useState(1);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [toast, setToast] = useState("");
  const [occasion, setOccasion] = useState("");

  const cartCount = useMemo(() => cart.reduce((total, line) => total + line.quantity, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((total, line) => total + line.product.price * line.quantity, 0), [cart]);

  const announce = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setActiveImage(0);
    setCustomization("");
    setModalQuantity(1);
  };

  const addToCart = (product: Product, quantity = 1, note = "") => {
    const normalizedNote = note.trim();
    const id = `${product.id}|${normalizedNote}`;
    setCart((current) => {
      const existing = current.find((line) => line.id === id);
      if (existing) return current.map((line) => line.id === id ? { ...line, quantity: line.quantity + quantity } : line);
      return [...current, { id, product, quantity, customization: normalizedNote }];
    });
    announce(`${product.name} added to your selection`);
  };

  const changeQuantity = (id: string, delta: number) => setCart((current) => current.map((line) => line.id === id ? { ...line, quantity: line.quantity + delta } : line).filter((line) => line.quantity > 0));
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const chooseOccasion = (value: string) => { setOccasion(value); scrollTo("custom"); };
  const submitCustom = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    announce("Demo enquiry captured — the bakery would reply here.");
    event.currentTarget.reset();
  };

  return (
    <main className="demo-storefront">
      <header className="demo-header">
        <a href="#home" className="demo-brand" aria-label="Blue Ribbon Bakery home"><span className="demo-brand__mark"><i /><i /></span><span><strong>Blue Ribbon</strong><small>BAKERY · DARYAGANJ</small></span></a>
        <button className="demo-menu-toggle" type="button" aria-label="Toggle menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>{mobileOpen ? <X size={21} /> : <span><i /><i /></span>}</button>
        <nav className={mobileOpen ? "demo-nav demo-nav--open" : "demo-nav"} aria-label="Main navigation">
          <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#menu" onClick={() => setMobileOpen(false)}>Shop</a>
          <a href="#menu" onClick={() => setMobileOpen(false)}>Cakes</a>
          <a href="#custom" onClick={() => setMobileOpen(false)}>Custom cake</a>
          <a href="#story" onClick={() => setMobileOpen(false)}>About</a>
          <a href="#visit" onClick={() => setMobileOpen(false)}>Contact</a>
        </nav>
        <div className="demo-header__actions"><button type="button" aria-label="Search" onClick={() => announce("Demo search is ready for the live catalogue.")}><Search size={17} /></button><button type="button" aria-label="Favourites" onClick={() => announce("Favourites are reserved for the live shop.")}><Heart size={17} /></button><button className="demo-cart-button" type="button" onClick={() => setCartOpen(true)}><ShoppingBag size={17} /><span>Selection</span><b key={cartCount}>{cartCount}</b></button></div>
      </header>

      <section className="demo-hero" id="home">
        <div className="demo-hero__copy"><p className="demo-kicker"><span /> Custom cakes · Daryaganj</p><h1>Cakes for<br /><em>life&apos;s special</em><br />moments.</h1><p className="demo-hero__lead">Handcrafted cakes, thoughtful details, and something made just for the people you love.</p><div className="demo-hero__actions"><a className="demo-button demo-button--blue" href="#custom">Design your cake <ArrowRight size={15} /></a><a className="demo-text-link" href="#menu">Explore the collection <ArrowDown size={14} /></a></div><div className="demo-hero__note"><span>01</span><div><strong>Made for your moment</strong><small>Share your idea. We&apos;ll help make it real.</small></div></div></div>
        <div className="demo-hero__visual"><div className="demo-hero__halo" /><div className="demo-hero__image"><Image src="/images/demo/celebration-cake.png" alt="Celebration cake with a deep blue ribbon" fill priority sizes="(max-width: 760px) 92vw, 52vw" /></div><div className="demo-hero__badge"><CakeSlice size={17} /><span>Custom<br /><strong>celebrations</strong></span></div><div className="demo-hero__caption"><span>BLUE RIBBON / 01</span><span>From the counter</span></div></div>
      </section>

      <section className="demo-values" aria-label="Why choose Blue Ribbon"><div><CakeSlice size={19} /><strong>Made for your moment</strong><small>One-of-a-kind celebrations</small></div><div><Gift size={19} /><strong>Thoughtful details</strong><small>Designed around your idea</small></div><div><Truck size={19} /><strong>Direct from the bakery</strong><small>Personal, simple, local</small></div><div><MapPin size={19} /><strong>Daryaganj roots</strong><small>A familiar name in Old Delhi</small></div></section>

      <section className="demo-occasions section-shell"><div className="demo-section-head"><div><p className="demo-kicker"><span /> Start with the moment</p><h2>What are we <em>celebrating?</em></h2></div><p>Every special cake starts with a reason. Choose yours and we&apos;ll take you to the right place.</p></div><div className="demo-occasion-grid">{occasions.map((item) => <button className={occasion === item.label ? "demo-occasion demo-occasion--active" : "demo-occasion"} type="button" key={item.label} onClick={() => chooseOccasion(item.label)}><span className="demo-occasion__image"><Image src={item.image} alt="" fill sizes="(max-width: 700px) 88vw, 22vw" /></span><strong>{item.label}</strong><small>{item.detail}</small><ArrowUpRight size={16} /></button>)}</div></section>

      <section className="demo-cakes section-shell" id="menu"><div className="demo-section-head"><div><p className="demo-kicker"><span /> A few favourites</p><h2>Beautiful by <em>design.</em></h2></div><p>Start with a signature cake, then make it yours with a message, a colour, or a little more imagination.</p></div><div className="demo-product-grid">{products.map((product, index) => <article className="demo-product" key={product.id}><button className="demo-product__image" type="button" onClick={() => openProduct(product)} aria-label={`View ${product.name}`}><Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 88vw, 25vw" /><span>{String(index + 1).padStart(2, "0")}</span><i><Heart size={15} /></i></button><div className="demo-product__body"><div><small>{product.category} · {product.weight}</small><h3>{product.name}</h3><p>{product.note}</p></div><div className="demo-product__foot"><strong>₹{product.price.toLocaleString("en-IN")} <small>demo price</small></strong><button className="demo-product__details-button" type="button" onClick={() => openProduct(product)}>View details <ArrowUpRight size={13} /></button></div></div></article>)}</div></section>

      <section className="demo-custom section-shell" id="custom"><div className="demo-custom__visual"><div className="demo-custom__image"><Image src="/images/demo/chocolate-cake.png" alt="Chocolate celebration cake with a blue ribbon" fill sizes="(max-width: 800px) 90vw, 40vw" /></div><span className="demo-custom__seal"><Star size={13} fill="currentColor" /> MADE FOR YOU</span></div><div className="demo-custom__content"><p className="demo-kicker"><span /> Your idea, made edible</p><h2>Dream it.<br /><em>We bake it.</em></h2><p>Tell us what you&apos;re celebrating, what you&apos;re imagining, and when you need it. This demo shows how a custom cake request can feel as special as the cake itself.</p><div className="demo-steps"><span><b>01</b><strong>Tell us the occasion</strong></span><span><b>02</b><strong>Choose your mood</strong></span><span><b>03</b><strong>Receive a personal quote</strong></span></div></div><form className="demo-custom__form" onSubmit={submitCustom}><div className="demo-form-head"><span><CakeSlice size={18} /></span><div><small>CUSTOM CAKE ENQUIRY</small><strong>Let&apos;s make something memorable.</strong></div></div><div className="demo-form-grid"><label>Occasion<select required value={occasion} onChange={(event) => setOccasion(event.target.value)}><option value="" disabled>Choose occasion</option><option>Birthday</option><option>Anniversary</option><option>Wedding</option><option>Baby shower</option><option>Just because</option></select></label><label>Required date<input required type="date" /></label><label>Size / servings<select required defaultValue=""><option value="" disabled>Choose size</option><option>Small · serves 6–8</option><option>Medium · serves 10–12</option><option>Large · serves 16+</option></select></label><label>Flavour<select required defaultValue=""><option value="" disabled>Choose flavour</option><option>Chocolate</option><option>Fresh fruit</option><option>Classic cream</option><option>Something else</option></select></label></div><label>Tell us about your idea<textarea required rows={3} placeholder="Colours, message, reference, or anything you have in mind…" /></label><div className="demo-form-foot"><span><Sparkles size={14} /> Demo flow · no request is sent</span><button className="demo-button demo-button--blue" type="submit">Request a quote <ArrowUpRight size={15} /></button></div></form></section>

      <section className="demo-story section-shell" id="story"><div className="demo-story__image"><Image src="/images/blue-ribbon-storefront-brand.jpg" alt="Blue Ribbon Bakery storefront in Daryaganj" fill sizes="(max-width: 760px) 90vw, 45vw" /></div><div className="demo-story__copy"><p className="demo-kicker"><span /> A little about Blue Ribbon</p><h2>A familiar name<br />for <em>special days.</em></h2><p>From the neighbourhood counter to the table where everyone gathers, Blue Ribbon is imagined here as a bakery that makes celebration feel personal.</p><a className="demo-text-link demo-text-link--dark" href="#visit">Find your way to us <ArrowUpRight size={15} /></a><div className="demo-story__signature"><strong>BR</strong><span><b>Blue Ribbon Bakery</b><small>DARYAGANJ · OLD DELHI</small></span></div></div></section>

      <section className="demo-visit section-shell" id="visit"><div><p className="demo-kicker"><span /> Come say hello</p><h2>The bakery<br />behind the <em>moments.</em></h2><p>Have a cake idea, a question, or a reason to celebrate? The bakery is a message away.</p><div className="demo-visit__links"><a className="demo-button demo-button--blue" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Heart size={15} /> Follow along <ArrowUpRight size={14} /></a><a className="demo-button demo-button--outline" href="https://www.google.com/maps/search/?api=1&query=Blue+Ribbon+Bakery+Ansari+Road+Daryaganj+New+Delhi" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a></div></div><div className="demo-contact-card"><div className="demo-contact-card__top"><span>THE BAKERY</span><strong>BR</strong></div><div><MapPin size={17} /><span><small>FIND US</small><b>Ansari Road, Daryaganj<br />Old Delhi, New Delhi</b></span></div><div><Clock3 size={17} /><span><small>WHEN TO VISIT</small><b>Ask the bakery for today&apos;s timings</b></span></div></div></section>

      <section className="demo-final"><p className="demo-kicker"><span /> Something worth celebrating</p><h2>Make it<br /><em>your moment.</em></h2><a className="demo-button demo-button--cream" href="#custom">Start a custom cake <ArrowRight size={15} /></a></section>

      <footer className="demo-footer"><div className="demo-footer__brand"><a href="#home" className="demo-brand"><span className="demo-brand__mark"><i /><i /></span><span><strong>Blue Ribbon</strong><small>BAKERY · DARYAGANJ</small></span></a><p>Demo concept · illustrative content for presentation</p></div><div className="demo-footer__links"><a href="#menu">Shop cakes</a><a href="#custom">Custom cakes</a><a href="#story">Our story</a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12} /></a></div><small>© 2026 Blue Ribbon Bakery · The Art of Celebration</small></footer>

      {cartOpen && <aside className="demo-cart-drawer" aria-label="Your selection"><button className="demo-cart-drawer__scrim" type="button" aria-label="Close selection" onClick={() => setCartOpen(false)} /><div className="demo-cart-drawer__panel"><div className="demo-drawer-head"><div><small>BLUE RIBBON / SELECTION</small><h2>Your order.</h2></div><button type="button" aria-label="Close selection" onClick={() => setCartOpen(false)}><X size={19} /></button></div>{cart.length ? <div className="demo-drawer-lines">{cart.map((line) => <div className="order-line" key={line.id}><div className="order-line__image"><Image src={line.product.image} alt="" fill sizes="44px" /></div><div className="order-line__copy"><strong>{line.product.name}</strong><span>{line.product.weight} · ₹{line.product.price.toLocaleString("en-IN")}</span></div><div className="quantity-control" aria-label={`Quantity of ${line.product.name}`}><button type="button" aria-label={`Remove one ${line.product.name}`} onClick={() => changeQuantity(line.id, -1)}><Minus size={11} /></button><span>{line.quantity}</span><button type="button" aria-label={`Add one ${line.product.name}`} onClick={() => changeQuantity(line.id, 1)}><Plus size={11} /></button></div></div>)}</div> : <div className="demo-drawer-empty"><ShoppingBag size={24} /><strong>Your selection is waiting.</strong><span>Choose a cake or biscuit box to begin.</span></div>}<div className="demo-drawer-total"><span>Illustrative total</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div><p className="demo-drawer-note">Demo only — final availability, pricing and fulfilment would be confirmed by the bakery.</p><a className={cart.length ? "demo-button demo-button--blue order-submit" : "demo-button demo-button--blue order-submit demo-button--disabled"} href={cart.length ? whatsappUrl(cart) : undefined} target={cart.length ? "_blank" : undefined} rel={cart.length ? "noreferrer" : undefined} aria-disabled={!cart.length} onClick={(event) => { if (!cart.length) event.preventDefault(); }}>Continue on WhatsApp <ArrowUpRight size={15} /></a><button className="demo-button demo-button--outline demo-checkout-button" type="button" disabled={!cart.length} onClick={() => { setCartOpen(false); setOrderPlaced(false); setCheckoutOpen(true); }}>Review demo checkout <ArrowUpRight size={15} /></button></div></aside>}

      {checkoutOpen && <dialog className="demo-checkout-dialog" open aria-label="Demo checkout" onClick={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false); }}><div className="demo-checkout-modal"><div className="demo-drawer-head"><div><small>BLUE RIBBON / DEMO CHECKOUT</small><h2>{orderPlaced ? "Order placed." : "Almost there."}</h2></div><button type="button" aria-label="Close checkout" onClick={() => setCheckoutOpen(false)}><X size={19} /></button></div>{orderPlaced ? <div className="demo-success"><span><Check size={22} /></span><h3>Your demo order has been received.</h3><strong>BR-DEMO-2048</strong><p>In the live bakery experience, this step would connect to payment and confirmation.</p><button className="demo-button demo-button--blue" type="button" onClick={() => setCheckoutOpen(false)}>Continue browsing <ArrowUpRight size={15} /></button></div> : <form onSubmit={(event) => { event.preventDefault(); setOrderPlaced(true); announce("Demo order placed successfully."); }}><div className="demo-checkout-steps"><span className="demo-checkout-steps--active">01 Details</span><span>02 Fulfilment</span><span>03 Confirmation</span></div><div className="demo-checkout-grid"><div className="demo-checkout-fields"><label>Full name<input required placeholder="Your name" /></label><label>Phone number<input required inputMode="tel" placeholder="+91" /></label><label>Email address<input type="email" placeholder="you@example.com" /></label><label>Fulfilment<select defaultValue="pickup"><option value="pickup">Store pickup · demo</option><option value="delivery">Home delivery · demo</option></select></label><label className="demo-checkout-fields__wide">Address or pickup note<textarea rows={3} placeholder="Add a note for the bakery…" /></label></div><aside className="demo-summary"><span>Order summary</span>{cart.map((line) => <div className="demo-summary__line" key={line.id}><span>{line.product.name}<small>{line.product.weight} · ×{line.quantity}</small></span><strong>₹{(line.product.price * line.quantity).toLocaleString("en-IN")}</strong></div>)}<div className="demo-summary__total"><span>Illustrative total</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div><button className="demo-button demo-button--blue" type="submit">Place demo order <ArrowUpRight size={15} /></button></aside></div><p className="demo-disclaimer"><Sparkles size={14} /> Demo only — no payment or order is sent.</p></form>}</div></dialog>}

      {selectedProduct && <dialog className="product-dialog demo-product-dialog" open aria-label={`${selectedProduct.name} details`} onClick={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}><button className="product-dialog__product-nav product-dialog__product-nav--prev" type="button" aria-label="View previous product" onClick={() => { const index = products.findIndex((product) => product.id === selectedProduct.id); setSelectedProduct(products[(index - 1 + products.length) % products.length]); setActiveImage(0); }}><ChevronLeft size={17} /></button><button className="product-dialog__product-nav product-dialog__product-nav--next" type="button" aria-label="View next product" onClick={() => { const index = products.findIndex((product) => product.id === selectedProduct.id); setSelectedProduct(products[(index + 1) % products.length]); setActiveImage(0); }}><ChevronRight size={17} /></button><div className="product-modal demo-product-modal"><div className="demo-drawer-head"><div><small>BLUE RIBBON / THE COLLECTION</small><h2>Product details.</h2></div><button type="button" aria-label="Close product details" onClick={() => setSelectedProduct(null)}><X size={19} /></button></div><div className="demo-product-modal__body"><div><div className="product-modal__main-image demo-product-modal__image"><Image src={selectedProduct.gallery[activeImage]} alt={selectedProduct.name} fill sizes="(max-width: 760px) 90vw, 48vw" priority /></div><div className="product-modal__thumbs demo-product-modal__thumbs">{selectedProduct.gallery.map((src, index) => <button className={activeImage === index ? "product-modal__thumb product-modal__thumb--active" : "product-modal__thumb"} type="button" key={`${src}-${index}`} onClick={() => setActiveImage(index)} aria-label={`Show product photo ${index + 1}`}><Image src={src} alt="" fill sizes="90px" /><span>0{index + 1}</span></button>)}</div></div><div className="demo-product-modal__content"><p className="demo-kicker"><span /> {selectedProduct.category} · BLUE RIBBON</p><h3>{selectedProduct.name}</h3><p>{selectedProduct.description}</p><div className="demo-product-modal__price"><span>DEMO PRICE · {selectedProduct.weight}</span><strong>₹{selectedProduct.price.toLocaleString("en-IN")}</strong></div><div className="demo-product-modal__facts"><span><Check size={13} /> Illustrative catalogue item</span><span><Clock3 size={13} /> Bakery confirms lead time</span></div><label className="demo-product-modal__note">Personal note <textarea id="product-custom-request" value={customization} onChange={(event) => setCustomization(event.target.value)} placeholder="A message, occasion, or special request…" rows={3} /></label><div className="demo-product-modal__buy"><div className="product-modal__quantity"><button type="button" aria-label="Decrease quantity" onClick={() => setModalQuantity((quantity) => Math.max(1, quantity - 1))}><Minus size={13} /></button><span>{modalQuantity.toString().padStart(2, "0")}</span><button type="button" aria-label="Increase quantity" onClick={() => setModalQuantity((quantity) => Math.min(20, quantity + 1))}><Plus size={13} /></button></div><button className="demo-button demo-button--blue product-modal__add" type="button" onClick={() => { addToCart(selectedProduct, modalQuantity, customization); setSelectedProduct(null); setCartOpen(true); }}>Add to selection <ShoppingBag size={16} /></button></div><small className="demo-product-modal__disclaimer">No payment is taken in this demo. The bakery confirms final details before fulfilment.</small></div></div></div></dialog>}

      <div className={toast ? "demo-toast demo-toast--visible" : "demo-toast"} role="status" aria-live="polite"><Check size={14} /> {toast}</div>
    </main>
  );
}
