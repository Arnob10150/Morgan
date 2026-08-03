import { expect, test } from "@playwright/test";

test("enhanced experience renders without overflow and supports its controls", async ({ page }, testInfo) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveTitle(/Morgan Design BD/);
  await expect(page.locator("#home .hero-title")).toBeVisible();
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

  const soundToggle = page.locator(".sound-control");
  await expect(soundToggle).toHaveAccessibleName(/turn click sounds off/i);
  await expect(soundToggle).toHaveAttribute("aria-pressed", "true");
  await soundToggle.click();
  await expect(soundToggle).toHaveAttribute("aria-pressed", "false");
  await expect(soundToggle).toHaveAccessibleName(/turn click sounds on/i);
  await soundToggle.click();
  await expect(soundToggle).toHaveAttribute("aria-pressed", "true");

  const firstProduct = page.getByRole("button", { name: /open woven & denim image/i });
  await firstProduct.scrollIntoViewIfNeeded();
  await firstProduct.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  if (testInfo.project.name === "desktop-edge") {
    await expect.poll(
      () => page.locator("#products img.product-img").evaluateAll(
        (images) => images.every((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0),
      ),
      { timeout: 20_000 },
    ).toBe(true);
    await page.locator("#products").screenshot({ path: "test-results/professional-products.png" });
    await page.locator(".atelier-feature").screenshot({ path: "test-results/professional-atelier.png" });
  }
});
