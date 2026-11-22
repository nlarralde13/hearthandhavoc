import { expect, test } from "@playwright/test";

test("player can begin the Western Road and reload into the first encounter", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Choose your beginning" })).toBeVisible();
  await page.getByLabel("Character name").fill("Mara");
  await page.getByRole("button", { name: "Enter the world" }).click();

  await expect(page.getByText("SYSTEM // HOMESTEAD ONLINE · WESTERN ROAD AVAILABLE")).toBeVisible();
  await expect(page.getByTestId("adventure-turn")).toHaveText("0 / 20");

  await page.getByRole("button", { name: "Explore Grounds" }).click();
  await page.getByRole("button", { name: "Accept Quest" }).click();
  await page.getByRole("button", { name: "Head Out on Adventure" }).click();

  for (let turn = 1; turn <= 4; turn += 1) {
    await page.getByRole("button", { name: "Advance" }).click();
    await expect(page.getByTestId("adventure-turn")).toHaveText(`${turn} / 20`);
  }

  await page.getByRole("button", { name: "Advance" }).click();
  await expect(page.getByRole("heading", { name: "Goblin in the timber" })).toBeVisible();
  await page.reload();

  await expect(page.getByTestId("adventure-turn")).toHaveText("5 / 20");
  await expect(page.getByRole("heading", { name: "Goblin in the timber" })).toBeVisible();
});
