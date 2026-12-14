import { test, expect } from "@playwright/test";

test.describe("StuffCombobox wheel listener (GitHub #48)", () => {
  test("opening search does not register a non-passive wheel listener warning", async ({
    page,
  }) => {
    const wheelViolations: string[] = [];
    page.on("console", (msg) => {
      const text = msg.text();
      if (
        text.includes("non-passive event listener") &&
        text.includes("wheel")
      ) {
        wheelViolations.push(text);
      }
    });

    await page.goto("/");

    // First-run empty state uses the Desired search CTA placeholder;
    // after a selection the Desired table uses "Search...".
    const combobox = page.getByRole("combobox").first();
    await expect(combobox).toBeVisible();
    await combobox.click();

    const listbox = page.getByRole("listbox");
    await expect(listbox).toBeVisible();
    await expect(listbox).not.toHaveAttribute("data-anchor");

    // Give Chrome a beat to emit any Violation for the newly attached listeners.
    await page.waitForTimeout(250);
    expect(wheelViolations).toEqual([]);
  });
});
