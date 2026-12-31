import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Découvrir la gamme Parfums" }).click();
});

test("affiche 3 produits", async ({ page }) => {
  await expect(page.getByRole("article")).toHaveCount(3);
});

test("défile horizontalement sur mobile", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile uniquement");
  const list = page.getByRole("list", { name: "Produits" });
  const overflow = await list.evaluate((el) => el.scrollWidth > el.clientWidth);
  expect(overflow).toBe(true);
});

test("zoome l'image au survol", async ({ page, isMobile }) => {
  test.skip(isMobile, "survol à la souris");
  const image = page.getByRole("img", { name: "Nuit Royale", exact: true });
  await image.hover();
  await expect(image).toHaveCSS("transform", "matrix(1.12, 0, 0, 1.12, 0, 0)");
});
