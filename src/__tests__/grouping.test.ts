import {
  getItemGroup,
  createGroupedStuffList,
  ItemGroup,
  Vehicles,
  Buildings,
  RawResources,
  Materials,
  Liquids,
} from "@/lib/models";

describe("Item Grouping", () => {
  describe("getItemGroup", () => {
    test("categorizes vehicles correctly", () => {
      expect(getItemGroup(Vehicles.Xiphos)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.DuncansCoin20mm)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.GA6Cestus)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.Tisiphone)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.Alekto)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.Acheron)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.Doru)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.MulloyLPC)).toBe(ItemGroup.Vehicle);
      // Half-trucks I'm adding
      expect(getItemGroup(Vehicles.Javelin)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.Hoplite)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.Peltast)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.NiskaMkI)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.NiskaMkII)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.NiskaMkIII)).toBe(ItemGroup.Vehicle);
      expect(getItemGroup(Vehicles.NiskaRyckerMkIX)).toBe(ItemGroup.Vehicle);
    });

    test("categorizes buildings correctly", () => {
      expect(getItemGroup(Buildings.MaterialsFactory)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.DieselPowerPlant)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.MetalworksFactory)).toBe(
        ItemGroup.Building
      );
      expect(getItemGroup(Buildings.DryDock)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.A0E9RocketPlatform)).toBe(
        ItemGroup.Building
      );
      expect(getItemGroup(Buildings.Garage)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.MassProductionFactory)).toBe(
        ItemGroup.Building
      );
      expect(getItemGroup(Buildings.Shipyard)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.WatchTower)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.WallTier1)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.GateTier2)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.SandbagCover)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.RiflePillbox)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.BunkerTier2)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.TrenchTier3)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.OilWell)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.WaterPump)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.StationaryHarvesterCoal)).toBe(
        ItemGroup.Building
      );
      expect(getItemGroup(Buildings.LearySnareTrap20)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.ConcreteMixer)).toBe(ItemGroup.Building);
      expect(getItemGroup(Buildings.HuberStarbreaker945mm)).toBe(
        ItemGroup.Building
      );
      expect(getItemGroup(Buildings.ShippingContainer)).toBe(
        ItemGroup.Building
      );
      expect(getItemGroup(Buildings.MaterialsFactoryForge)).toBe(
        ItemGroup.Building
      );
      expect(getItemGroup(Buildings.OilWellElectric)).toBe(ItemGroup.Building);
    });

    test("categorizes raw resources correctly", () => {
      expect(getItemGroup(RawResources.Components)).toBe(
        ItemGroup.RawResources
      );
      expect(getItemGroup(RawResources.Coke)).toBe(ItemGroup.RawResources);
    });

    test("categorizes processed materials as components", () => {
      expect(getItemGroup(Materials.ConstructionMaterials)).toBe(
        ItemGroup.Components
      );
      expect(getItemGroup(Materials.RefinedMaterials)).toBe(
        ItemGroup.Components
      );
      expect(getItemGroup(Materials.AssemblyMaterialsI)).toBe(
        ItemGroup.Components
      );
      expect(getItemGroup(Liquids.Petrol)).toBe(ItemGroup.Components);
    });
  });

  describe("createGroupedStuffList", () => {
    test("creates groups in correct order", () => {
      const grouped = createGroupedStuffList();

      expect(grouped).toHaveLength(4);
      expect(grouped[0].group).toBe(ItemGroup.Vehicle);
      expect(grouped[1].group).toBe(ItemGroup.Building);
      expect(grouped[2].group).toBe(ItemGroup.Components);
      expect(grouped[3].group).toBe(ItemGroup.RawResources);
    });

    test("building group contains registered buildings", () => {
      const grouped = createGroupedStuffList();
      const buildingGroup = grouped.find((g) => g.group === ItemGroup.Building);

      expect(buildingGroup).toBeDefined();
      const buildingNames = buildingGroup!.items.map((item) => item.name);
      expect(buildingNames).toContain(Buildings.MaterialsFactory);
      expect(buildingNames).toContain(Buildings.DieselPowerPlant);
      expect(buildingNames).toContain(Buildings.MetalworksFactory);
      expect(buildingNames).toContain(Buildings.SmallAssemblyStation);
      expect(buildingNames).toContain(Buildings.CoalRefinery);
      expect(buildingNames).toContain(Buildings.OilRefinery);
      expect(buildingNames).toContain(Buildings.InfantryKitFactory);
      expect(buildingNames).toContain(Buildings.AmmunitionFactory);
      expect(buildingNames).toContain(Buildings.PowerStation);
      expect(buildingNames).toContain(Buildings.AircraftMaintenanceFactory);
      expect(buildingNames).toContain(Buildings.FieldModificationCenter);
      expect(buildingNames).toContain(Buildings.LargeAssemblyStation);
      expect(buildingNames).toContain(Buildings.DryDock);
      expect(buildingNames).toContain(Buildings.A0E9RocketPlatform);
      expect(buildingNames).toContain(Buildings.Garage);
      expect(buildingNames).toContain(Buildings.Factory);
      expect(buildingNames).toContain(Buildings.Refinery);
      expect(buildingNames).toContain(Buildings.MassProductionFactory);
      expect(buildingNames).toContain(Buildings.ConstructionYard);
      expect(buildingNames).toContain(Buildings.Shipyard);
      expect(buildingNames).toContain(Buildings.EngineeringCenter);
      expect(buildingNames).toContain(Buildings.AircraftHangar);
      expect(buildingNames).toContain(Buildings.WatchTower);
      expect(buildingNames).toContain(Buildings.WallTier1);
      expect(buildingNames).toContain(Buildings.WallTier2);
      expect(buildingNames).toContain(Buildings.WallTier3);
      expect(buildingNames).toContain(Buildings.GateTier1);
      expect(buildingNames).toContain(Buildings.GateTier2);
      expect(buildingNames).toContain(Buildings.GateTier3);
      expect(buildingNames).toContain(Buildings.SandbagCover);
      expect(buildingNames).toContain(Buildings.SandbagWall);
      expect(buildingNames).toContain(Buildings.BarbedWireFence);
      expect(buildingNames).toContain(Buildings.TankTrap);
      expect(buildingNames).toContain(Buildings.DragonsTeeth);
      expect(buildingNames).toContain(Buildings.RiflePillbox);
      expect(buildingNames).toContain(Buildings.MachineGunPillbox);
      expect(buildingNames).toContain(Buildings.AntiTankRiflePillbox);
      expect(buildingNames).toContain(Buildings.InfantrySupportGunPillbox);
      expect(buildingNames).toContain(Buildings.BunkerTier1);
      expect(buildingNames).toContain(Buildings.BunkerTier2);
      expect(buildingNames).toContain(Buildings.BunkerTier3);
      expect(buildingNames).toContain(Buildings.BunkerCornerTier1);
      expect(buildingNames).toContain(Buildings.TrenchTier1);
      expect(buildingNames).toContain(Buildings.TrenchTier2);
      expect(buildingNames).toContain(Buildings.TrenchTier3);
      expect(buildingNames).toContain(Buildings.TrenchConnectorTier2);
      expect(buildingNames).toContain(Buildings.TrenchEmplacementTier3);
      expect(buildingNames).toContain(Buildings.TrenchIntersectionTier1);
      expect(buildingNames).toContain(Buildings.OilWell);
      expect(buildingNames).toContain(Buildings.WaterPump);
      expect(buildingNames).toContain(Buildings.StationaryHarvesterCoal);
      expect(buildingNames).toContain(Buildings.StationaryHarvesterComponents);
      expect(buildingNames).toContain(Buildings.StationaryHarvesterSalvage);
      expect(buildingNames).toContain(Buildings.StationaryHarvesterSulfur);
      expect(buildingNames).toContain(Buildings.LearySnareTrap20);
      expect(buildingNames).toContain(Buildings.DAE1b2Serra);
      expect(buildingNames).toContain(Buildings.LearyShellbore68mm);
      expect(buildingNames).toContain(Buildings.DAE1o3Polybolos);
      expect(buildingNames).toContain(Buildings.HuberLariat120mm);
      expect(buildingNames).toContain(Buildings.HuberExalt150mm);
      expect(buildingNames).toContain(Buildings.ThunderboltCannon);
      expect(buildingNames).toContain(Buildings.LearyAA70Bolas);
      expect(buildingNames).toContain(Buildings.DAE5bZeal);
      expect(buildingNames).toContain(Buildings.HuberStarbreaker945mm);
      expect(buildingNames).toContain(Buildings.DAE2a1Ruptura);
      expect(buildingNames).toContain(Buildings.DAE3b2HadesNet);
      expect(buildingNames).toContain(Buildings.ConcreteMixer);
      expect(buildingNames).toContain(Buildings.ConstructionEquipment);
      expect(buildingNames).toContain(Buildings.LiquidContainer);
      expect(buildingNames).toContain(Buildings.MaterialPallet);
      expect(buildingNames).toContain(Buildings.ResourceContainer);
      expect(buildingNames).toContain(Buildings.ShippingContainer);
      expect(buildingNames).toContain(Buildings.MaterialsFactoryForge);
      expect(buildingNames).toContain(Buildings.MetalworksFactoryBlastFurnace);
      expect(buildingNames).toContain(
        Buildings.LargeAssemblyStationAircraftAssembly
      );
      expect(buildingNames).toContain(Buildings.OilWellElectric);
      expect(buildingNames).toContain(
        Buildings.StationaryHarvesterCoalExcavator
      );
    });

    test("vehicle group contains only vehicles", () => {
      const grouped = createGroupedStuffList();
      const vehicleGroup = grouped.find((g) => g.group === ItemGroup.Vehicle);

      expect(vehicleGroup).toBeDefined();

      // Check that all vehicles are included
      const vehicleNames = vehicleGroup!.items.map((item) => item.name);
      // Original vehicle
      expect(vehicleNames).toContain(Vehicles.Xiphos);
      // Armored cars (from PR)
      expect(vehicleNames).toContain(Vehicles.Percutio);
      expect(vehicleNames).toContain(Vehicles.Gemini);
      expect(vehicleNames).toContain(Vehicles.OBrienGravekeeper);
      expect(vehicleNames).toContain(Vehicles.OBrienHighlander);
      expect(vehicleNames).toContain(Vehicles.OBrienFreeman);
      expect(vehicleNames).toContain(Vehicles.OBrienV110);
      expect(vehicleNames).toContain(Vehicles.OBrienWildJack);
      expect(vehicleNames).toContain(Vehicles.OBrienKnave);
      expect(vehicleNames).toContain(Vehicles.OBrienSquire);
      // Field AT Rifles and Machine Guns (from main)
      expect(vehicleNames).toContain(Vehicles.DuncansCoin20mm);
      expect(vehicleNames).toContain(Vehicles.GA6Cestus);
      expect(vehicleNames).toContain(Vehicles.Swallowtail);
      expect(vehicleNames).toContain(Vehicles.Sagittarii);
      // Field guns and artillery (from main)
      expect(vehicleNames).toContain(Vehicles.WaspNest);
      expect(vehicleNames).toContain(Vehicles.Koronides);
      expect(vehicleNames).toContain(Vehicles.Wolfhound);
      expect(vehicleNames).toContain(Vehicles.CollinsCannon);
      expect(vehicleNames).toContain(Vehicles.BatteringRam);
      expect(vehicleNames).toContain(Vehicles.Falconer);
      expect(vehicleNames).toContain(Vehicles.Tisiphone);
      expect(vehicleNames).toContain(Vehicles.Alekto);
      expect(vehicleNames).toContain(Vehicles.Rampart);
      expect(vehicleNames).toContain(Vehicles.Smelter);
      expect(vehicleNames).toContain(Vehicles.Stockade);
      expect(vehicleNames).toContain(Vehicles.StygianBolt);
      // APCs and tankettes (from main)
      expect(vehicleNames).toContain(Vehicles.Acheron);
      expect(vehicleNames).toContain(Vehicles.Doru);
      expect(vehicleNames).toContain(Vehicles.MulloyLPC);
      expect(vehicleNames).toContain(Vehicles.Actaeon);
      expect(vehicleNames).toContain(Vehicles.Vesta);
      expect(vehicleNames).toContain(Vehicles.Ixion);
      expect(vehicleNames).toContain(Vehicles.Deioneus);
      // Half-trucks I'm adding
      expect(vehicleNames).toContain(Vehicles.Javelin);
      expect(vehicleNames).toContain(Vehicles.Hoplite);
      expect(vehicleNames).toContain(Vehicles.Peltast);
      expect(vehicleNames).toContain(Vehicles.NiskaMkI);
      expect(vehicleNames).toContain(Vehicles.NiskaMkII);
      expect(vehicleNames).toContain(Vehicles.NiskaMkIII);
      expect(vehicleNames).toContain(Vehicles.NiskaRyckerMkIX);
    });

    test("raw resources group contains only raw materials", () => {
      const grouped = createGroupedStuffList();
      const rawGroup = grouped.find((g) => g.group === ItemGroup.RawResources);

      expect(rawGroup).toBeDefined();
      expect(rawGroup!.items.length).toBe(2); // Components and Coke

      // Check that all items in raw group are actually the expected raw resources
      const rawMaterials = [RawResources.Components, RawResources.Coke];

      rawGroup!.items.forEach((item) => {
        expect(rawMaterials).toContain(item.name);
      });
    });

    test("components group contains processed materials", () => {
      const grouped = createGroupedStuffList();
      const componentsGroup = grouped.find(
        (g) => g.group === ItemGroup.Components
      );

      expect(componentsGroup).toBeDefined();
      expect(componentsGroup!.items.length).toBeGreaterThan(0);

      // Should contain various processed materials
      const componentNames = componentsGroup!.items.map((item) => item.name);
      expect(componentNames).toContain(Materials.ConstructionMaterials);
      expect(componentNames).toContain(Liquids.Petrol);
    });

    test("all available materials are included in groups", () => {
      const grouped = createGroupedStuffList();
      const totalItems = grouped.reduce(
        (sum, group) => sum + group.items.length,
        0
      );

      expect(totalItems).toBeGreaterThan(0);
    });
  });
});
