import { test, expect } from "@playwright/test";
import { Materials } from "../src/lib/models";

test.describe("Mobile task tabs", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("lets a phone user finish a plan across Plan, Recipes, and Report", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByRole("tab", { name: "Plan" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Recipes" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Report" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "What are you building?" })
    ).toBeVisible();
    await expect(
      page.getByText(`Recipes: ${Materials.ConstructionMaterials}`)
    ).toHaveCount(0);

    const combobox = page.getByRole("combobox");
    await combobox.fill("Construction Materials");
    await page
      .getByRole("listbox")
      .getByText(Materials.ConstructionMaterials, { exact: true })
      .click();

    await page.getByLabel("Desired count").fill("1");
    await expect(page.getByRole("combobox")).toHaveValue(
      Materials.ConstructionMaterials
    );
    await expect(page.getByLabel("Need summary")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Existing items" })
    ).toHaveAttribute("aria-expanded", "false");

    await page.getByRole("tab", { name: "Recipes" }).click();
    await expect(
      page.getByText(`Recipes: ${Materials.ConstructionMaterials}`)
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Plan" })).toHaveCount(0);

    await page.evaluate(() => window.scrollTo(0, 400));
    await page.getByRole("tab", { name: "Report" }).click();
    await expect(page.getByRole("heading", { name: "Need" })).toBeInViewport();
    await expect(page.getByText("Initial components")).toBeVisible();

    await page.getByRole("tab", { name: "Plan" }).click();
    await page.getByRole("button", { name: "View Report" }).click();
    await expect(page.getByRole("heading", { name: "Need" })).toBeVisible();
  });
});
