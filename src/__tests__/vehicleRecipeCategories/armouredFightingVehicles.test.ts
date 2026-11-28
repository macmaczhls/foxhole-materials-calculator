import { Vehicles } from "../../lib/models";
import { armouredFightingVehicleRecipes } from "../../lib/vehicles/armouredFightingVehicles";

describe("armouredFightingVehicleRecipes category", () => {
  test("contains armored cars", () => {
    expect(armouredFightingVehicleRecipes.has(Vehicles.Xiphos)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.Percutio)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.Gemini)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.OBrienV110)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.OBrienKnave)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.OBrienSquire)).toBe(
      true
    );
    expect(armouredFightingVehicleRecipes.has(Vehicles.OBrienGravekeeper)).toBe(
      true
    );
    expect(armouredFightingVehicleRecipes.has(Vehicles.OBrienHighlander)).toBe(
      true
    );
    expect(armouredFightingVehicleRecipes.has(Vehicles.OBrienFreeman)).toBe(
      true
    );
    expect(armouredFightingVehicleRecipes.has(Vehicles.OBrienWildJack)).toBe(
      true
    );
  });

  test("contains tankettes", () => {
    expect(armouredFightingVehicleRecipes.has(Vehicles.Actaeon)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.Vesta)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.Ixion)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.Deioneus)).toBe(true);
  });

  test("contains landing APCs", () => {
    expect(armouredFightingVehicleRecipes.has(Vehicles.Acheron)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.Doru)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.MulloyLPC)).toBe(true);
  });

  test("contains half-tracks", () => {
    expect(armouredFightingVehicleRecipes.has(Vehicles.Javelin)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.Hoplite)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.Peltast)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.NiskaMkI)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.NiskaMkII)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.NiskaMkIII)).toBe(true);
    expect(armouredFightingVehicleRecipes.has(Vehicles.NiskaRyckerMkIX)).toBe(
      true
    );
  });
});
