import { render, screen } from "@testing-library/react";
import { NeedPlaceholder } from "../app/components/NeedPlaceholder";

describe("NeedPlaceholder", () => {
  it("shows the dimmed Materials, Buildings, and Power strip", () => {
    render(<NeedPlaceholder />);

    expect(screen.getByLabelText("Need summary placeholder")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Need" })).toBeTruthy();
    expect(screen.getByText("Materials")).toBeTruthy();
    expect(screen.getByText("Buildings")).toBeTruthy();
    expect(screen.getByText("Power")).toBeTruthy();
    expect(screen.getAllByText("0 awaiting data")).toHaveLength(3);
  });
});
