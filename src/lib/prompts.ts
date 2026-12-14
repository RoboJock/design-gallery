import { USES, type UseId } from "../data/styles";
import { LAYOUTS, type LayoutId } from "./layouts";

export function writePrompts(input: {
  name: string;
  uses: UseId[];
  layout: LayoutId;
  page: string;
  ink: string;
  accent: string;
}) {
  const meta = LAYOUTS[input.layout];
  const name = input.name.trim() || "Untitled";
  const useLabel = input.uses
    .map((id) => USES.find((use) => use.id === id)?.label ?? id)
    .join(", ")
    .toLowerCase();
  const avoid = `${meta.avoid.charAt(0).toLowerCase()}${meta.avoid.slice(1)}`;
  const shortPrompt = `Match a ${useLabel} screen called ${name}. Use the ${input.layout} arrangement. Page ${input.page}, type ${input.ink}, accent ${input.accent}.`;
  const fullPrompt = `Design a ${useLabel} example called ${name}. Arrangement: ${input.layout}. ${meta.layout} ${meta.type} Colors: page ${input.page}, type ${input.ink}, accent ${input.accent} used once. Density: ${meta.density} Do not add ${avoid} The visible words should include “${name}”.`;
  return { shortPrompt, fullPrompt };
}
