import { render, screen } from "@testing-library/react";
import { Combobox, ComboboxOptions } from "@headlessui/react";
import GroupedComboboxOptions from "../app/components/GroupedComboboxOptions";
import { Materials, type GroupedStuff } from "../lib/models";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} {...props} />;
  },
}));

global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

describe("GroupedComboboxOptions", () => {
  const groups: GroupedStuff[] = [
    {
      group: "Components",
      items: [
        { name: Materials.ConstructionMaterials },
        { name: "Custom Material Without Icon" },
      ],
    },
  ];

  it("renders group headers and options, including items without icons", () => {
    render(
      <Combobox value="" onChange={() => undefined}>
        <ComboboxOptions static>
          <GroupedComboboxOptions filteredGroups={groups} />
        </ComboboxOptions>
      </Combobox>
    );

    expect(screen.getByText("Components")).toBeTruthy();
    expect(screen.getByText(Materials.ConstructionMaterials)).toBeTruthy();
    expect(screen.getByText("Custom Material Without Icon")).toBeTruthy();
  });
});
