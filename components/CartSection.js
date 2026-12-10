import { money } from "../lib/storefront";

export default function CartSection({ count, activeSection, lines, coupon, K, total, nav }) {
  return (
        <section
          id="Cart"
          hidden={!count && activeSection !== "Cart"}
          className="band narrow"
        >
          <h2>Your Cart</h2>
          {lines}
          {count > 0 && (
            <>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  K("This coupon is unavailable.");
                }}
              >
                <label>
                  Coupon code
                  <input required />
                </label>
                <button>Apply</button>
                {coupon}
              </form>
              <h2>Total　{money(total)}</h2>
              <p>
                Demo checkout prepares an enquiry. No order is placed or payment
                taken.
              </p>
              <button className="btn" onClick={() => nav("Checkout")}>
                Try demo checkout →
              </button>
            </>
          )}
        </section>
  );
}
