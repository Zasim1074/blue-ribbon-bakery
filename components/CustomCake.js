import { useLayoutEffect, useRef, useState } from "react";
import { whatsappNumber } from "../data/site";

export default function CustomCake() {
  const [expanded, setExpanded] = useState(false);
  const [formHeight, setFormHeight] = useState(0);
  const formRef = useRef(null);
  useLayoutEffect(() => {
    const form = formRef.current;
    const update = () => setFormHeight(form.offsetHeight);
    const observer = new ResizeObserver(update);
    observer.observe(form);
    update();
    return () => observer.disconnect();
  }, []);
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = ["Name", "Mobile number", "Email", "Occasion", "Date required", "Cake size", "Tiers", "Flavour", "Egg preference", "Finish", "Cake message", "Design details", "Delivery address"];
    const details = fields.map((field) => [field, String(data.get(field) || "").trim()]).filter(([, value]) => value).map(([field, value]) => `${field}: ${value}`);
    const message = ["Hello! I'd like to enquire about a custom cake.", ...details, "Please confirm availability and price."].join("\n");
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="Custom" className="custom-cake-section band" aria-labelledby="custom-cake-title">
      <div className="custom-cake-heading">
        <h2 id="custom-cake-title">Custom Cake Order <span aria-hidden="true">🎂</span></h2>
        <p>Tell us about your dream cake and we’ll help bring it to life.</p>
        <div className="heading-ornament" aria-hidden="true">✦</div>
      </div>
      <div className="custom-steps">
        <div><span aria-hidden="true">✎</span><strong>1. Share your ideas</strong><small>Tell us what you have in mind</small></div>
        <div><span aria-hidden="true">☏</span><strong>2. We confirm</strong><small>We’ll discuss the details with you</small></div>
        <div><span aria-hidden="true">✧</span><strong>3. We create</strong><small>Your cake is made for your occasion</small></div>
      </div>
      <div id="custom-form-preview" className={`custom-form-preview${expanded ? " is-expanded" : ""}`} style={{ maxHeight: formHeight ? `${expanded ? formHeight : formHeight * 0.4}px` : undefined }}>
      <form ref={formRef} className="custom-cake-form" onSubmit={submit} onPointerDownCapture={() => setExpanded(true)} onFocusCapture={() => setExpanded(true)}>
        <h3>📋 Your Custom Cake Details</h3>
        <div className="custom-form-grid">
          <label>Your name *<input name="Name" autoComplete="name" required placeholder="Your name" /></label>
          <label>Mobile number *<input name="Mobile number" type="tel" autoComplete="tel" required placeholder="Your phone number" /></label>
          <label className="custom-full custom-email">Email address<input name="Email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
          <label>Occasion<select name="Occasion" defaultValue=""><option value="">Select occasion</option><option>🎉 Birthday</option><option>💍 Anniversary</option><option>💒 Wedding</option><option>🥳 Baby shower</option><option>🎓 Graduation</option><option>💼 Corporate event</option><option>🌸 Other</option></select></label>
          <label>Delivery date *<input name="Date required" type="date" required /></label>
          <label>Cake size / weight *<select name="Cake size" required defaultValue="500 g"><option>500 g</option><option>1 kg</option><option>1.5 kg</option><option>2 kg</option><option>3 kg+</option></select></label>
          <label>Number of tiers<select name="Tiers" defaultValue="1 tier"><option>1 tier</option><option>2 tiers</option><option>3 tiers</option></select></label>
          <label>Flavour *<select name="Flavour" required defaultValue="Chocolate"><option>Chocolate</option><option>Butterscotch</option><option>Red velvet</option><option>Pineapple</option><option>Vanilla</option><option>Mango</option><option>Strawberry</option><option>Other (specify in notes)</option></select></label>
          <label>Egg preference<select name="Egg preference" defaultValue=""><option value="">Select preference</option><option>Eggless</option><option>No preference</option></select></label>
          <fieldset className="custom-full custom-finish"><legend>Cake type / finish</legend>{["Cream cake", "Fondant", "Photo print", "Designer / sculpted"].map((finish, index) => <label key={finish}><input type="radio" name="Finish" value={finish} defaultChecked={index === 0} />{finish}</label>)}</fieldset>
          <label className="custom-full">Message on cake<input name="Cake message" maxLength={100} placeholder="e.g. Happy Birthday!" /></label>
          <label className="custom-full">Design description / special instructions<textarea name="Design details" placeholder="Describe the theme, colours, decorations or anything else you have in mind." /></label>
          <div className="custom-full custom-reference"><strong>Reference image (optional)</strong><div><span aria-hidden="true">📷</span><p>Share a reference image on WhatsApp</p><small>Attach your image in the chat after opening your enquiry.</small></div></div>
          <label className="custom-full">Delivery address <span>(leave blank for store pickup)</span><textarea name="Delivery address" autoComplete="street-address" placeholder="Delivery address and PIN code" /></label>
        </div>
        <button className="btn custom-submit" type="submit">Send enquiry on WhatsApp →</button>
        <p className="custom-form-note">The bakery will confirm availability and pricing with you.</p>
      </form>
      </div>
      <div className="custom-form-toggle"><button type="button" className="btn" aria-expanded={expanded} aria-controls="custom-form-preview" onClick={() => setExpanded(!expanded)}>{expanded ? "Show less ↑" : "View full form ↓"}</button></div>
    </section>
  );
}
