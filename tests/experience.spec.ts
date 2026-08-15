import { expect, test } from "@playwright/test";

test("enhanced experience renders without overflow and supports its controls", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveTitle(/Morgan Design BD/);
  await expect(page.locator("#home .hero-title")).toBeVisible();
  await expect(page.locator("#home .hero-background-video")).toBeAttached();
  await expect(page.locator("#home canvas")).toHaveCount(0);
  await expect(page.locator(".capability-marquee")).toBeVisible();
  await expect(page.locator(".atelier-feature")).toBeAttached();

  const horizontalOverflow = await page.evaluate(() => {
    const scrollXBefore = window.scrollX;
    window.scrollTo(window.scrollX + 5000, window.scrollY);
    const scrolled = window.scrollX > scrollXBefore;
    window.scrollTo(scrollXBefore, window.scrollY);
    return scrolled;
  });
  expect(horizontalOverflow).toBe(false);
  await page.waitForTimeout(1_100);

  if (testInfo.project.name === "desktop-edge") {
    await page.screenshot({ path: "test-results/professional-home.png", fullPage: false });
  } else {
    const menuButton = page.getByRole("button", { name: /toggle navigation/i });
    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await page.screenshot({ path: "test-results/professional-mobile.png", fullPage: false });
    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  }

  await expect(page.locator(".sound-control")).toHaveCount(0);

  await expect(page.locator("#mainNav .navbar-logo")).toBeVisible();

  const firstProduct = page.getByRole("link", { name: /knit products/i });
  await firstProduct.scrollIntoViewIfNeeded();
  await expect(firstProduct).toHaveAttribute("href", "/products/knit");

  if (testInfo.project.name === "desktop-edge") {
    await expect(page.locator("#products img.home-product-image")).toHaveCount(4);
  }
});

test("footer exposes the brand logo and social links", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator(".footer-logo")).toBeAttached();
  await expect(page.locator(".footer-social a")).toHaveCount(2);
});

test("separate company pages expose the live Morgan content", async ({ request }) => {
  test.setTimeout(120_000);
  const routes = [
    ["/about-us", "/videos/heroes/about.mp4"],
    ["/our-process", "/videos/heroes/process.mp4"],
    ["/products", "/videos/heroes/products.mp4"],
    ["/products/knit", "/videos/heroes/knit.mp4"],
    ["/products/woven", "/videos/heroes/woven.mp4"],
    ["/products/sweater", "/videos/heroes/sweater.mp4"],
    ["/products/home-textile", "/videos/heroes/home-textile.mp4"],
    ["/own-factory", "/videos/heroes/factory.mp4"],
    // Blog temporarily disabled.
    // ["/blog", "/videos/heroes/blog.mp4"],
  ] as const;

  for (const [route, video] of routes) {
    const response = await request.get(route);
    expect(response.ok(), `${route} should return successfully`).toBe(true);
    const markup = await response.text();
    expect(markup).toContain(video);
    expect(markup).toContain("/images/live/");
  }
});

test("product pages expose complete compact galleries", async ({ page }) => {
  test.setTimeout(120_000);
  const galleries = [
    ["knit", 40],
    ["woven", 40],
    ["sweater", 20],
    ["home-textile", 33],
  ] as const;

  for (const [slug, count] of galleries) {
    await page.goto(`/products/${slug}`, { waitUntil: "domcontentloaded" });
    const cards = page.locator(".live-product-gallery-item");
    await expect(cards, `${slug} should include its full original gallery`).toHaveCount(count);

    const firstCard = cards.first();
    await firstCard.scrollIntoViewIfNeeded();
    const size = await firstCard.boundingBox();
    expect(size?.width, `${slug} images should render as compact cards`).toBeLessThan(400);
    const lastImageSrc = await cards.last().locator("img").getAttribute("src");
    expect(decodeURIComponent(lastImageSrc ?? "")).toContain(
      `/gallery/${slug}/product-${String(count).padStart(2, "0")}.webp`,
    );
  }
});

test("contact hero uses the animated gradient instead of a video", async ({ page }) => {
  await page.goto("/contact-us", { waitUntil: "domcontentloaded" });

  await expect(page.locator(".contact-hero")).toBeVisible();
  await expect(page.locator(".contact-hero-wave")).toBeAttached();
  await expect(page.locator(".contact-hero video")).toHaveCount(0);

  // The brand card carries the logo and squares up on hover.
  await expect(page.locator(".brand-card__content img")).toBeVisible();
});
