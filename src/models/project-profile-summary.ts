import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantIaqrvtSchema, type StatusVariantIaqrvt } from "./status-variant-iaqrvt.js";

export type ProjectProfileSummary = {
  /** The domain ID of the project profile. */
  domainId: string;
  /** The ID of the project profile. */
  id: string;
  /** The name of a project profile. */
  name: string;
  /** The description of the project profile. */
  description?: string;
  /** The status of a project profile. */
  status?: StatusVariantIaqrvt;
  /** The user who created the project profile. */
  createdBy: string;
  /** The timestamp of when the project profile was created. */
  createdAt?: string;
  /** The timestamp at which a project profile was last updated. */
  lastUpdatedAt?: string;
  /** The domain unit ID of the project profile. */
  domainUnitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectProfileSummarySchema: Schema<ProjectProfileSummary> = s.object<ProjectProfileSummary>(
  {
    domainId: s.string(),
    id: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusVariantIaqrvtSchema)),
    createdBy: s.string(),
    createdAt: s.optional(s.string()),
    lastUpdatedAt: s.optional(s.string()),
    domainUnitId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
