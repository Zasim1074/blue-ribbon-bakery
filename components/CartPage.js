"use client";

import useStorefront from "../hooks/useStorefront";
import { whatsappNumber } from "../data/site";
import Header from "./Header";
import Footer from "./Footer";
import CartSection from "./CartSection";
import CartLines from "./CartLines";
import Checkout from "./Checkout";
import OrderPreview from "./OrderPreview";
import StoreDialog from "./StoreDialog";

export default function CartPage({ checkoutPage = false }) {
  const state = useStorefront();
  const { cart, C, count, product, editCake, total, coupon, K, nav, pickup, P, O, order, activeSection } = state;
  const lines = <CartLines {...{ cart, C, count, product, editCake }} />;
  const preview = checkoutPage && order && activeSection === "OrderPreview";
  return (
    <>
      <Header {...state} />
      <main className="cart-page">
        {preview ? <OrderPreview {...{ order, activeSection, product }} /> : <CartSection {...{ count, lines, coupon, K, total, nav }} activeSection={checkoutPage ? "Checkout" : "Cart"} checkout={<Checkout {...{ pickup, P, cart, product, total, O, nav }} />} />}
      </main>
      <Footer />
      <StoreDialog {...state} lines={lines} wa={`https://wa.me/${whatsappNumber}?text=`} />
    </>
  );
}
