import { whatsappNumber } from "../data/site";

export const money = (n) => "₹" + n.toLocaleString("en-IN");
export const img = (id) => "/images/" + id + ".webp";
export function demoChat(message) {
  const recipient = whatsappNumber;
  return (
    "https://wa.me/" +
    recipient +
    "?text=" +
    encodeURIComponent(
      "Blue Ribbon Bakery · Order enquiry\n" +
        message +
        "\nPlease confirm availability and price.",
    )
  );
}
export const go = (route) => {
  if (decodeURIComponent(location.hash.slice(1)) === route)
    document
      .getElementById(route.startsWith("cake/") ? "Product" : route)
      ?.scrollIntoView();
  else location.hash = encodeURIComponent(route);
};
export function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
