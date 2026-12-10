"use client";
import useStorefront from "../hooks/useStorefront";
import { whatsappNumber } from "../data/site";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Collections from "../components/Collections";
import WhyChooseUs from "../components/WhyChooseUs";
import InstagramSection from "../components/InstagramSection";
import CustomerReviews from "../components/CustomerReviews";
import Favourites from "../components/Favourites";
import CartSection from "../components/CartSection";
import Checkout from "../components/Checkout";
import OrderPreview from "../components/OrderPreview";
import CartLines from "../components/CartLines";
import StoreDialog from "../components/StoreDialog";

export default function Page() {
  const { selected, setCategory, modal, M, menu, U, cart, C, fav, size, S, qty, Q, note, N, Y, pickup, P, order, O, coupon, K, activeSection, view, setView, dialog, reduceMotion, scrollYProgress, openCake, total, count, nav, heart, product, current, add } = useStorefront();
  const lines = <CartLines {...{ cart, C, count, product }} />;
  const wa = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=` : "";
  return (
    <>
      <Header {...{ reduceMotion, scrollYProgress, menu, U, M, nav, count }} />
      <Hero />
      <main>
        <About />
        <Collections {...{ fav, heart, openCake, reduceMotion }} />
        <InstagramSection />
        <WhyChooseUs />
        <CustomerReviews />
        <Favourites {...{ fav, activeSection, reduceMotion, heart, openCake }} />
        <CartSection {...{ count, activeSection, lines, coupon, K, total, nav }} />
        <Checkout {...{ count, activeSection, pickup, P, cart, product, total, O, nav }} />
        <OrderPreview {...{ order, activeSection, product }} />
        <Contact />
      </main>
      <Footer />
      <StoreDialog {...{ dialog, modal, current, M, count, lines, total, nav, view, setView, fav, selected, heart, size, S, qty, Q, note, N, add, wa }} />
    </>
  );
}
