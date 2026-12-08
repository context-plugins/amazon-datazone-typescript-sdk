import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainUnitFilterForProjectSchema,
  type DomainUnitFilterForProject,
} from "./domain-unit-filter-for-project.js";

/** Exactly one member is set. */
export type ProjectGrantFilter = {
  domainUnitFilter?: DomainUnitFilterForProject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectGrantFilterSchema: Schema<ProjectGrantFilter> = s.object<ProjectGrantFilter>(
  {
    domainUnitFilter: s.optional(s.lazy(() => domainUnitFilterForProjectSchema)),
  },
  { additionalProperties: s.json() },
);
