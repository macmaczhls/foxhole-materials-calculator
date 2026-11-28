import { render } from "@testing-library/react";
import { DeployVersionGuard } from "../app/components/DeployVersionGuard";

describe("DeployVersionGuard", () => {
  it("renders nothing", () => {
    const { container } = render(<DeployVersionGuard />);
    expect(container).toBeEmptyDOMElement();
  });
});
