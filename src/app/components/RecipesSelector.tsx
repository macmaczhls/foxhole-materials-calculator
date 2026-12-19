import { selectTreeRecipe } from "@/lib/features/desiredSlice";
import { useAppDispatch } from "@/lib/hooks";
import { IRecipe } from "@/lib/models";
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

export function RecipesSelector({
  rowId,
  stuff,
  recipes,
  treePath,
}: RecipesSelectorProps) {
  const selectedRecipe = useTreeSelectedRecipe(rowId, treePath);
  const dispatch = useAppDispatch();

  const selectRecipe = (recipe: IRecipe) => {
    dispatch(selectTreeRecipe({ rowId, recipe, treePath }));
  };

  return (
    <div className="relative z-10 panel-compact max-w-full min-w-0">
      <div className="relative z-10 min-w-0">
        <span className="font-medium text-sm tracking-wide text-muted-300">
          {stuff}
        </span>
        <RadioGroup
          value={selectedRecipe}
          onChange={(e) => selectRecipe(e)}
          aria-label={`Recipe for ${stuff}`}
          className="mt-1 min-w-0"
        >
          {recipes.map((recipe) => (
            <Field
              key={recipe.id}
              className="mb-0.5 flex min-w-0 items-start gap-2"
            >
              <Radio
                value={recipe}
                className="group mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border border-border-600 bg-panel-300 data-[checked]:bg-accent-500 data-[disabled]:bg-gray-800"
              >
                <span className="invisible size-2 rounded-full bg-white group-data-[checked]:visible" />
              </Radio>
              <Label className="flex min-w-0 flex-1 flex-row flex-wrap items-center gap-x-1 gap-y-0.5 data-[disabled]:opacity-50">
                <div className="flex min-w-0 flex-row flex-wrap gap-1">
                  {recipe.required.map((e) => (
                    <StuffIcon
                      key={e.stuff}
                      stuffName={e.stuff}
                      count={e.count}
                    />
                  ))}
                </div>
                <div className="flex min-w-0 flex-row flex-wrap items-center gap-1">
                  <ArrowRightIcon className="mx-1 size-6 shrink-0 text-muted-400" />
                  {recipe.produced.map((e) => (
                    <StuffIcon
                      key={e.stuff}
                      stuffName={e.stuff}
                      count={e.count}
                    />
                  ))}
                </div>
                {recipe.productionSite ? (
                  <span className="ml-2 text-xs text-muted-400">
                    at {recipe.productionSite}
                  </span>
                ) : null}
                {recipe.powerMw != null && recipe.powerMw > 0 ? (
                  <span className="ml-2 text-xs text-muted-400">
                    {recipe.powerMw} MW
                  </span>
                ) : null}
                {recipe.outputPowerMw != null && recipe.outputPowerMw > 0 ? (
                  <span className="ml-2 text-xs text-muted-400">
                    supplies {recipe.outputPowerMw} MW
                  </span>
                ) : null}
              </Label>
            </Field>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
}
