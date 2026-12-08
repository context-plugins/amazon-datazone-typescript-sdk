import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectDeletionErrorSchema, type ProjectDeletionError } from "./project-deletion-error.js";
import {
  projectStatusVariantUyysyaSchema,
  type ProjectStatusVariantUyysya,
} from "./project-status-variant-uyysya.js";

export type ProjectSummary = {
  /** The identifier of a Amazon DataZone domain where the project exists. */
  domainId: string;
  /** The identifier of a project. */
  id: string;
  /** The name of a project. */
  name: string;
  /** The description of a project. */
  description?: string;
  /** The status of the project. */
  projectStatus?: ProjectStatusVariantUyysya;
  /**
   * Specifies the error message that is returned if the operation cannot be successfully completed.
   */
  failureReasons?: ProjectDeletionError[];
  /** The Amazon DataZone user who created the project. */
  createdBy: string;
  /** The timestamp of when a project was created. */
  createdAt?: string;
  /** The timestamp of when the project was updated. */
  updatedAt?: string;
  /** The ID of the domain unit. */
  domainUnitId?: string;
  /** The category of the project. */
  projectCategory?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectSummarySchema: Schema<ProjectSummary> = s.object<ProjectSummary>(
  {
    domainId: s.string(),
    id: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    projectStatus: s.optional(s.lazy(() => projectStatusVariantUyysyaSchema)),
    failureReasons: s.optional(s.array(s.lazy(() => projectDeletionErrorSchema))),
    createdBy: s.string(),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
    domainUnitId: s.optional(s.string()),
    projectCategory: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
