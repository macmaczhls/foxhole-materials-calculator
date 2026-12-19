import { render, screen } from "@testing-library/react";
import {
  FeedbackFooter,
  GITHUB_ISSUES_URL,
} from "../app/components/FeedbackFooter";

describe("FeedbackFooter", () => {
  it("links to the repository issues page", () => {
    render(<FeedbackFooter />);

    const link = screen.getByRole("link", {
      name: "Report a bug or suggest an enhancement",
    });
    expect(link).toHaveAttribute("href", GITHUB_ISSUES_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("pads the footer above the mobile task tab bar", () => {
    const { container } = render(<FeedbackFooter />);
    expect(container.querySelector("footer")?.className).toContain("pb-36");
    expect(container.querySelector("footer")?.className).toContain("lg:pb-3");
  });
});
