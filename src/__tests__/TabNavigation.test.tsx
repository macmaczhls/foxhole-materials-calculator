import { fireEvent, render, screen } from "@testing-library/react";
import { TabNavigation } from "../app/components/TabNavigation";

describe("TabNavigation", () => {
  it("highlights the active tab and notifies on change", () => {
    const onTabChange = jest.fn();
    render(<TabNavigation activeTab="desired" onTabChange={onTabChange} />);

    expect(
      screen.getByRole("button", { name: "Desired items" }).className
    ).toContain("border-accent-400");
    expect(
      screen.getByRole("button", { name: "Existing items" }).className
    ).toContain("border-transparent");

    fireEvent.click(screen.getByRole("button", { name: "Existing items" }));
    expect(onTabChange).toHaveBeenCalledWith("existing");
  });

  it("can switch back to desired", () => {
    const onTabChange = jest.fn();
    render(<TabNavigation activeTab="existing" onTabChange={onTabChange} />);

    fireEvent.click(screen.getByRole("button", { name: "Desired items" }));
    expect(onTabChange).toHaveBeenCalledWith("desired");
  });

  it("applies an optional className for narrow-only placement", () => {
    const onTabChange = jest.fn();
    const { container } = render(
      <TabNavigation
        activeTab="desired"
        onTabChange={onTabChange}
        className="lg:hidden"
      />
    );

    expect(container.firstChild).toHaveClass("lg:hidden");
  });
});
