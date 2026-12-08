import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  selectionModeProjectsForRuleSchema,
  type SelectionModeProjectsForRule,
} from "./selection-mode-projects-for-rule.js";

export type ProjectsForRule = {
  /** The selection mode of the rule. */
  selectionMode: SelectionModeProjectsForRule;
  /** The specific projects in which the rule is created. */
  specificProjects?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectsForRuleSchema: Schema<ProjectsForRule> = s.object<ProjectsForRule>(
  {
    selectionMode: selectionModeProjectsForRuleSchema,
    specificProjects: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
