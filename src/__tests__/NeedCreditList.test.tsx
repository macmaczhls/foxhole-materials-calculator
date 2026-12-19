import { render, screen } from "@testing-library/react";
import { NeedCreditList } from "../app/components/NeedCreditList";
import { Liquids, RawResources } from "@/lib/models";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} {...props} />;
  },
}));

describe("NeedCreditList", () => {
  it("shows an empty state when there are no lines", () => {
    render(<NeedCreditList lines={[]} />);
    expect(screen.getByText("Nothing still needed")).toBeTruthy();
  });

  it("shows remaining need without stock credit", () => {
    render(
      <NeedCreditList
        lines={[
          {
            stuff: RawResources.Salvage,
            demand: 50,
            remaining: 50,
            credit: 0,
            covered: false,
          },
        ]}
      />
    );

    expect(screen.getAllByText(RawResources.Salvage).length).toBeGreaterThan(0);
    expect(screen.getByText("50 still needed")).toBeTruthy();
    expect(screen.queryByText("Covered")).toBeNull();
  });

  it("shows strikethrough demand, stock credit, and remaining need", () => {
    render(
      <NeedCreditList
        lines={[
          {
            stuff: RawResources.Salvage,
            demand: 50,
            remaining: 30,
            credit: 20,
            covered: false,
          },
        ]}
      />
    );

    expect(screen.getByText("50").tagName).toBe("S");
    expect(
      screen.getByText("−20 from stock → 30 still needed", { exact: false })
    ).toBeTruthy();
    expect(screen.queryByText("Covered")).toBeNull();
  });

  it("marks a fully credited line as covered", () => {
    render(
      <NeedCreditList
        lines={[
          {
            stuff: RawResources.Salvage,
            demand: 50,
            remaining: 0,
            credit: 50,
            covered: true,
          },
        ]}
      />
    );

    expect(
      screen.getByText("−50 from stock → 0 still needed", { exact: false })
    ).toBeTruthy();
    expect(screen.getByText("Covered")).toBeTruthy();
  });

  it("hides credit copy when asked to show remaining need only", () => {
    render(
      <NeedCreditList
        showCredit={false}
        lines={[
          {
            stuff: RawResources.Salvage,
            demand: 50,
            remaining: 0,
            credit: 50,
            covered: true,
          },
        ]}
      />
    );

    expect(screen.getByText("0 still needed")).toBeTruthy();
    expect(screen.queryByText(/from stock/)).toBeNull();
    expect(screen.queryByText("Covered")).toBeNull();
  });

  it("formats liquid credit with litre suffixes", () => {
    render(
      <NeedCreditList
        lines={[
          {
            stuff: Liquids.Petrol,
            demand: 25,
            remaining: 10,
            credit: 15,
            covered: false,
          },
        ]}
      />
    );

    expect(screen.getByText("25L").tagName).toBe("S");
    expect(
      screen.getByText("−15L from stock → 10L still needed", { exact: false })
    ).toBeTruthy();
  });
});
