import { selectTreeRecipe } from "@/lib/features/desiredSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { IRecipe } from "@/lib/models";
import {
  extraOutputCount,
  formatMpfCrateLabel,
  isRootTreePath,
  mpfCrateCount,
} from "@/lib/recipePath";
import { useTreeSelectedRecipe } from "@/lib/selectors";
import { RadioGroup, Field, Radio, Label } from "@headlessui/react";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import { StuffIcon } from "./StuffIcon";

interface RecipesSelectorProps {
  rowId: string;
  stuff: string;
  recipes: IRecipe[];
  treePath: string[];
}

function RecipeMeta({
  recipe,
  recipes,
  stuff,
  desiredCount,
  showExtraOutputs,
  showSite,
}: {
  recipe: IRecipe;
  recipes: IRecipe[];
  stuff: string;
  desiredCount: number;
  showExtraOutputs: boolean;
  showSite: boolean;
}) {
  const crateCount = mpfCrateCount(recipe, recipes, stuff);
  const extra = showExtraOutputs
    ? extraOutputCount(recipe, stuff, desiredCount)
    : 0;

  return (
    <>
      {showSite && recipe.productionSite ? (
        <span className="text-xs text-muted-400">
          at {recipe.productionSite}
        </span>
      ) : null}
      {crateCount != null ? (
        <span className="text-xs text-muted-300">
          {formatMpfCrateLabel(crateCount)}
        </span>
      ) : null}
      {recipe.powerMw != null && recipe.powerMw > 0 ? (
        <span className="text-xs text-muted-400">{recipe.powerMw} MW</span>
      ) : null}
      {recipe.outputPowerMw != null && recipe.outputPowerMw > 0 ? (
        <span className="text-xs text-muted-400">
          supplies {recipe.outputPowerMw} MW
        </span>
      ) : null}
      {extra > 0 ? (
        <span className="text-xs text-muted-200">
          Produces {extra} extra {stuff}
        </span>
      ) : null}
    </>
  );
}

function RecipeIcons({ recipe }: { recipe: IRecipe }) {
  return (
    <>
      <div className="flex flex-row flex-wrap gap-1">
        {recipe.required.map((e) => (
          <StuffIcon key={e.stuff} stuffName={e.stuff} count={e.count} />
        ))}
      </div>
      <ArrowRightIcon className="size-6 mx-1 shrink-0 text-muted-400" />
      <div className="flex flex-row flex-wrap gap-1">
        {recipe.produced.map((e) => (
          <StuffIcon key={e.stuff} stuffName={e.stuff} count={e.count} />
        ))}
      </div>
    </>
  );
}

export function RecipesSelector({
  rowId,
  stuff,
  recipes,
  treePath,
}: RecipesSelectorProps) {
  const selectedRecipe = useTreeSelectedRecipe(rowId, treePath);
  const dispatch = useAppDispatch();
  const desiredCount = useAppSelector((state) => {
    const row = state.desired.rows.find((candidate) => candidate.id === rowId);
    return row?.count ?? 0;
  });
  const emphasized = isRootTreePath(treePath);

  const selectRecipe = (recipe: IRecipe) => {
    dispatch(selectTreeRecipe({ rowId, recipe, treePath }));
  };

  return (
    <div
      className={
        emphasized ? "relative z-10 min-w-0" : "relative z-10 panel-compact"
      }
    >
      <div className="relative z-10 min-w-0">
        <span className="font-medium text-sm tracking-wide text-muted-300">
          {stuff}
        </span>
        {emphasized ? (
          <p className="mt-1 text-xs text-muted-400">
            Path choice updates Need
          </p>
        ) : null}
        <RadioGroup
          value={selectedRecipe}
          onChange={(e) => selectRecipe(e)}
          aria-label={`Recipe for ${stuff}`}
          className={emphasized ? "mt-2 flex flex-col gap-2" : "mt-1"}
        >
          {recipes.map((recipe) => (
            <Field
              key={recipe.id}
              className={
                emphasized
                  ? "flex min-w-0 cursor-pointer items-start gap-3 rounded-xl border border-border-600 bg-panel-300 p-3 has-[[data-checked]]:border-accent-400 has-[[data-checked]]:bg-panel-400"
                  : "flex items-center gap-2 mb-0.5"
              }
            >
              <Radio
                value={recipe}
                className="group mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-border-600 bg-panel-300 data-[checked]:bg-accent-500 data-[disabled]:bg-gray-800"
              >
                <span className="invisible size-2 rounded-full bg-white group-data-[checked]:visible" />
              </Radio>
              <Label
                className={
                  emphasized
                    ? "data-[disabled]:opacity-50 flex min-w-0 flex-1 cursor-pointer flex-col gap-2"
                    : "data-[disabled]:opacity-50 flex min-w-0 flex-row flex-wrap gap-x-1 gap-y-0.5 items-center"
                }
              >
                {emphasized ? (
                  <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-sm font-semibold text-muted-200">
                      {recipe.productionSite ?? stuff}
                    </span>
                    <RecipeMeta
                      recipe={recipe}
                      recipes={recipes}
                      stuff={stuff}
                      desiredCount={desiredCount}
                      showExtraOutputs
                      showSite={false}
                    />
                  </span>
                ) : null}
                <span className="flex min-w-0 flex-row flex-wrap items-center gap-x-1 gap-y-0.5">
                  <RecipeIcons recipe={recipe} />
                  {emphasized ? null : (
                    <span className="ml-2 flex flex-wrap items-center gap-x-2">
                      <RecipeMeta
                        recipe={recipe}
                        recipes={recipes}
                        stuff={stuff}
                        desiredCount={desiredCount}
                        showExtraOutputs={false}
                        showSite
                      />
                    </span>
                  )}
                </span>
              </Label>
            </Field>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
}
