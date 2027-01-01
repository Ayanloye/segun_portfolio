import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Every menu link leads to a real section", async ({ page }) => {
  const links = page.locator("header nav a");
  for (const link of await links.all()) {
    const target = await link.getAttribute("href");
    await expect(page.locator(target!)).toHaveCount(1);
  }
});

test("The menu works at this screen size", async ({ page, isMobile }) => {
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page.locator("#contact")).toBeInViewport();
});

test("The phone number can be tapped to call", async ({ page }) => {
  const phone = page.locator("#contact a[href^='tel:']");
  await expect(phone).toBeVisible();
  await expect(phone).toHaveAttribute("href", /^tel:\+\d{13}$/);
});

test("The CV opens as a PDF", async ({ request }) => {
  const cv = await request.get("/Segun-Ayanloye-CV.pdf");
  expect(cv.status()).toBe(200);
  expect((await cv.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("The profile photo loads", async ({ page }) => {
  const photo = page.getByAltText("Portrait of Segun Ayanloye");
  await expect(photo).toHaveJSProperty("complete", true);
  await expect(photo).not.toHaveJSProperty("naturalWidth", 0);
});

test("Every student photo loads", async ({ page }) => {
  const photos = page.locator(".reviews-row:not([aria-hidden]) img");
  await expect(photos).toHaveCount(6);
  for (const photo of await photos.all()) {
    await expect(photo).not.toHaveJSProperty("naturalWidth", 0);
  }
});

test("Student reviews move left until paused", async ({ page }) => {
  const track = page.locator(".reviews-track");
  const left = () => track.evaluate((el) => el.getBoundingClientRect().left);
  const start = await left();
  await expect.poll(left).toBeLessThan(start - 20);
  await page.getByRole("button", { name: "Pause reviews" }).click();
  const stopped = await left();
  await page.waitForTimeout(400);
  expect(await left()).toBe(stopped);
});

test("Clicking a student card opens the full review", async ({ page }) => {
  await page.getByRole("button", { name: "Pause reviews" }).click();
  await page.locator(".review").filter({ hasText: "Ogundoyin Clement" }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("more than just attending QA classes");
  await dialog.getByRole("button", { name: "Close review" }).click();
  await expect(dialog).toBeHidden();
});

test("The ID card keeps swinging", async ({ page }) => {
  const swing = page.locator(".badge-swing");
  const angle = () => swing.evaluate((card) => new DOMMatrix(getComputedStyle(card).transform).b);
  await page.waitForTimeout(3000);
  await expect.poll(angle).toBeGreaterThan(0.03);
  await expect.poll(angle).toBeLessThan(-0.03);
});

test("The page never scrolls sideways", async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("No accessibility violations", async ({ page }) => {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
