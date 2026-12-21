import { fireEvent, render, screen } from "@testing-library/react";
import { MobileTaskTabs } from "../app/components/MobileTaskTabs";

describe("MobileTaskTabs", () => {
  it("marks the active tab and notifies on change", () => {
    const onTabChange = jest.fn();
    render(<MobileTaskTabs activeTab="plan" onTabChange={onTabChange} />);

    expect(screen.getByRole("tab", { name: "Plan" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByRole("tab", { name: "Recipes" })).toHaveAttribute(
      "aria-selected",
      "false"
    );

    fireEvent.click(screen.getByRole("tab", { name: "Report" }));
    expect(onTabChange).toHaveBeenCalledWith("report");
  });
});
