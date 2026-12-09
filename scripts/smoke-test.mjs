import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto(process.env.BASE_URL || "http://localhost:3000", { waitUntil: "networkidle" });
  await page.locator(".demo-hero__visual").waitFor();
  const heroImage = page.locator(".demo-hero__image img");
  await heroImage.waitFor();
  await page.waitForFunction(() => {
    const image = document.querySelector(".demo-hero__image img");
    return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0;
  });
  const heroImageSource = await heroImage.getAttribute("src");
  const hasVideoOrCanvas = await page.locator(".hero-stage video, .hero-stage canvas").count();
  const heroTransformBefore = await page.locator(".demo-hero__visual").evaluate((element) => getComputedStyle(element).transform);

  await page.evaluate(() => window.scrollTo(0, 360));
  await page.waitForTimeout(700);
  const heroTransformAfter = await page.locator(".demo-hero__visual").evaluate((element) => getComputedStyle(element).transform);
  const heroRemainsStatic = heroTransformBefore === heroTransformAfter;

  await page.locator("#menu").scrollIntoViewIfNeeded();
  await page.locator(".demo-product__details-button").first().click();
  await page.locator(".product-dialog[open]").waitFor();
  const galleryThumbs = await page.locator(".product-modal__thumb").count();
  const photoArrowCount = await page.locator(".product-modal__arrow").count();
  const firstProductName = (await page.locator(".demo-product-modal__content h3").innerText()).trim();
  await page.locator(".product-dialog__product-nav--next").click();
  const nextProductName = (await page.locator(".demo-product-modal__content h3").innerText()).trim();
  const productNavigationWorks = firstProductName !== nextProductName;

  await page.locator("#product-custom-request").fill("Please add a short birthday message");
  await page.locator(".product-modal__quantity button[aria-label='Increase quantity']").click();
  await page.locator(".product-modal__add").click();
  await page.waitForTimeout(250);
  const cartCountAfterAdd = (await page.locator(".demo-cart-button b").innerText()).trim();
  const orderLinesAfterAdd = await page.locator(".order-line").count();
  const quantityAfterAdd = (await page.locator(".order-line .quantity-control span").innerText()).trim();
  const whatsappHref = await page.locator(".order-submit").getAttribute("href");
  const customRequestIncluded = Boolean(whatsappHref && decodeURIComponent(whatsappHref).includes("Please add a short birthday message"));
  const productImagesLoaded = await page.locator(".demo-product__image img").evaluateAll((images) =>
    images.every((image) => image.complete && image.naturalWidth > 0),
  );

  const result = {
    homepage: "loaded",
    heroImageSource,
    heroImageLoaded: true,
    noHeroVideoOrCanvas: hasVideoOrCanvas === 0,
    heroRemainsStatic,
    galleryThumbs,
    photoArrowCount,
    productNavigationWorks,
    cartCountAfterAdd,
    orderLinesAfterAdd,
    quantityAfterAdd,
    customRequestIncluded,
    productImagesLoaded,
    browserErrors: errors,
  };
  console.log(JSON.stringify(result, null, 2));

  if (
    !heroImageSource?.includes("celebration-cake") ||
    hasVideoOrCanvas !== 0 ||
    !heroRemainsStatic ||
    galleryThumbs !== 4 ||
    photoArrowCount !== 0 ||
    !productNavigationWorks ||
    cartCountAfterAdd !== "2" ||
    orderLinesAfterAdd !== 1 ||
    quantityAfterAdd !== "2" ||
    !customRequestIncluded ||
    !productImagesLoaded ||
    errors.length
  ) {
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
