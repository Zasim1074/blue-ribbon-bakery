"use client";
import useStorefront from "../hooks/useStorefront";
import { whatsappNumber } from "../data/site";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Collections from "../components/Collections";
import CustomCake from "../components/CustomCake";
import WhyChooseUs from "../components/WhyChooseUs";
import InstagramSection from "../components/InstagramSection";
import CustomerReviews from "../components/CustomerReviews";
import Favourites from "../components/Favourites";
import CartLines from "../components/CartLines";
import StoreDialog from "../components/StoreDialog";

export default function Page() {
  const { selected, setCategory, modal, M, menu, U, cart, C, fav, size, S, qty, Q, note, N, Y, pickup, P, order, O, coupon, K, activeSection, view, setView, dialog, reduceMotion, scrollYProgress, openCake, editCake, editingKey, total, count, nav, heart, product, current, add } = useStorefront();
  const lines = <CartLines {...{ cart, C, count, product, editCake }} />;
  const wa = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=` : "";
  return (
    <>
      <Header {...{ reduceMotion, scrollYProgress, menu, U, M, nav, count }} />
      <div className="announcement-bar" aria-label="Bakery announcements">
        <div className="announcement-track">
          {[0, 1].map((copy) => <div className="announcement-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
            <span>Decoration items available</span><span>Ask about discounts on website orders</span><span>Custom cakes for every celebration</span><span>Visit us in Daryaganj, Old Delhi</span>
          </div>)}
        </div>
      </div>
      <Hero />
      <main>
        <About />
        <InstagramSection />
        <Collections {...{ fav, heart, openCake, add, reduceMotion, activeSection }} />
        <CustomCake />
        <WhyChooseUs />
        <CustomerReviews />
        <Favourites {...{ fav, activeSection, reduceMotion, heart, openCake, add }} />
        <Contact />
      </main>
      <Footer />
      <StoreDialog {...{ dialog, modal, current, M, count, lines, total, nav, view, setView, fav, selected, heart, size, S, qty, Q, note, N, add, editingKey, wa }} />
    </>
  );
}
