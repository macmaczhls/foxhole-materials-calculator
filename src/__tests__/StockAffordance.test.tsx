import { fireEvent, render, screen } from "@testing-library/react";
import { StockAffordance } from "../app/components/StockAffordance";

describe("StockAffordance", () => {
  it("calls onAddExisting when the secondary CTA is clicked", () => {
    const onAddExisting = jest.fn();
    render(<StockAffordance onAddExisting={onAddExisting} />);

    expect(screen.getByText("Have stock already?")).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: /Add existing items/i })
    );
    expect(onAddExisting).toHaveBeenCalledTimes(1);
  });
});
