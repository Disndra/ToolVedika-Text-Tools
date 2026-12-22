import { ANALYSIS_TOOLS } from "./analysisTools";
import { CASE_TOOLS } from "./caseTools";
import { CLEANING_TOOLS } from "./cleaningTools";
import { MANIPULATION_TOOLS } from "./manipulationTools";
import { GENERATOR_TOOLS } from "./generatorTools";
import {
  CATEGORY_INFO,
  type ToolCategory,
  type ToolDefinition,
  type ToolFaq,
  type ToolIconName,
  type ToolUiMode,
} from "./types";

export { CATEGORY_INFO };
export type { ToolCategory, ToolDefinition, ToolFaq, ToolIconName, ToolUiMode };

export const TOOLS: ToolDefinition[] = [
  ...ANALYSIS_TOOLS,
  ...CASE_TOOLS,
  ...CLEANING_TOOLS,
  ...MANIPULATION_TOOLS,
  ...GENERATOR_TOOLS,
];

const TOOL_BY_SLUG = new Map(TOOLS.map((t) => [t.slug, t]));

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOL_BY_SLUG.get(slug);
}

export function getPopularTools(): ToolDefinition[] {
  return TOOLS.filter((t) => t.isPopular);
}

export function getToolsByCategory(category: ToolCategory): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === category);
}

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  return tool.relatedSlugs
    .map((slug) => TOOL_BY_SLUG.get(slug))
    .filter((t): t is ToolDefinition => Boolean(t));
}
