import { expect, test } from "@playwright/test";

const viewports = [
  { name: "iphone-15-pro-max", width: 430, height: 932 },
  { name: "iphone-landscape", width: 932, height: 430 },
  { name: "small-phone", width: 390, height: 844 },
  { name: "desktop", width: 1366, height: 768 },
];

test("responsive shell keeps the console and all navigation controls accessible", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Character name").fill("Viewport Tester");
  await page.getByRole("button", { name: "Enter the world" }).click();
  await expect(page.getByText("SYSTEM // HOMESTEAD ONLINE · WESTERN ROAD AVAILABLE")).toBeVisible();

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.screenshot({ path: `test-results/${viewport.name}.png`, fullPage: true });

    const overflow = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));
    expect(overflow.documentWidth, `${viewport.name} has horizontal overflow`).toBeLessThanOrEqual(overflow.viewportWidth);

    for (const label of ["Journal", "World Map", "Console", "Character", "Inventory", "Homestead"]) {
      await expect(page.getByRole("button", { name: label })).toBeVisible();
    }
  }
});
