import { render, screen } from "@testing-library/react";
import { BrandHeader } from "../app/components/BrandHeader";

describe("BrandHeader", () => {
  it("shows the product title and tagline", () => {
    render(<BrandHeader />);

    expect(
      screen.getByRole("heading", { name: "Foxhole Materials Calculator" })
    ).toBeTruthy();
    expect(
      screen.getByText("Plan crafts · count stock · pick recipes")
    ).toBeTruthy();
  });
});
