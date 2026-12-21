import { test, expect } from "@playwright/test";
import { Vehicles } from "../src/lib/vehicles";

test.describe("Recipe path emphasis", () => {
  test("desktop path cards update Need and nested nests expand in place", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const combobox = page.getByRole("combobox");
    await combobox.fill("R-1 Hauler");
    await page
      .getByRole("listbox")
      .getByText(Vehicles.R1Hauler, { exact: true })
      .click();
    await page.getByLabel("Desired count").fill("1");

    await expect(page.getByText(`Recipes: ${Vehicles.R1Hauler}`)).toBeVisible();
    await expect(page.getByText("Path choice updates Need")).toBeVisible();
    await expect(page.getByText("3 crates")).toBeVisible();
    await expect(page.getByText("Produces 8 extra R-1 Hauler")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Expand Basic Materials nest" })
    ).toBeVisible();
    await expect(
      page.getByRole("radiogroup", { name: "Recipe for Salvage" })
    ).toHaveCount(0);

    await page
      .getByRole("radiogroup", { name: `Recipe for ${Vehicles.R1Hauler}` })
      .getByRole("radio")
      .nth(1)
      .click();
    await expect(page.getByRole("heading", { name: "Need" })).toBeVisible();
    await expect(
      page
        .locator("[aria-labelledby='need-heading']")
        .locator("div.text-sm", { hasText: "Mass Production Factory" })
    ).toBeVisible();

    await page
      .getByRole("button", { name: "Expand Basic Materials nest" })
      .click();
    await expect(
      page.getByRole("radiogroup", { name: "Recipe for Basic Materials" })
    ).toBeVisible();
    await expect(
      page.getByRole("radiogroup", { name: "Recipe for Salvage" })
    ).toBeVisible();
  });

  test("phone Recipes tab keeps path cards usable", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await page.getByRole("combobox").fill("R-1 Hauler");
    await page
      .getByRole("listbox")
      .getByText(Vehicles.R1Hauler, { exact: true })
      .click();
    await page.getByLabel("Desired count").fill("1");
    await page.getByRole("tab", { name: "Recipes" }).click();

    await expect(page.getByText("Path choice updates Need")).toBeVisible();
    await expect(page.getByText("3 crates")).toBeVisible();
    await page
      .getByRole("radiogroup", { name: `Recipe for ${Vehicles.R1Hauler}` })
      .getByRole("radio")
      .nth(1)
      .click();

    const layout = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth);

    await page.getByRole("tab", { name: "Report" }).click();
    await expect(page.getByRole("heading", { name: "Need" })).toBeVisible();
    await expect(
      page
        .locator("[aria-labelledby='need-heading']")
        .locator("div.text-sm", { hasText: "Mass Production Factory" })
    ).toBeVisible();
  });
});
