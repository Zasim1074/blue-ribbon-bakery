import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(process.env.BASE_URL || "http://localhost:3000", { waitUntil: "networkidle" });
  await page.locator(".demo-hero__image img").waitFor();
  await page.waitForFunction(() => {
    const image = document.querySelector(".demo-hero__image img");
    return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0;
  });

  const heroMedia = await page.locator(".demo-hero__visual video, .demo-hero__visual canvas").count();
  await page.locator("#menu").scrollIntoViewIfNeeded();
  await page.locator(".demo-product__details-button").first().click();
  await page.locator(".product-dialog[open]").waitFor();

  const metrics = await page.locator(".product-dialog").evaluate((element) => ({
    width: element.getBoundingClientRect().width,
    height: element.getBoundingClientRect().height,
    viewportWidth: innerWidth,
    scrollWidth: element.scrollWidth,
    clientWidth: element.clientWidth,
  }));
  const thumbs = await page.locator(".product-modal__thumb").count();
  const addVisible = await page.locator(".product-modal__add").isVisible();
  const productNavigationVisible = await page.locator(".product-dialog__product-nav--next").isVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  const result = { heroMedia, metrics, thumbs, addVisible, productNavigationVisible, horizontalOverflow: overflow, errors };
  console.log(JSON.stringify(result, null, 2));

  if (heroMedia !== 0 || thumbs !== 4 || !addVisible || !productNavigationVisible || overflow || errors.length) {
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
