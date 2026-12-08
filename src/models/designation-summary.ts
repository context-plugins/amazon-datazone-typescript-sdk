import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  designationTypeDesignationSummarySchema,
  type DesignationTypeDesignationSummary,
} from "./designation-type-designation-summary.js";

export type DesignationSummary = {
  /** The identifier of the Amazon DataZone domain that contains the designation. */
  domainId: string;
  /** The unique ID of the designation. */
  id: string;
  /** The name of the designation. The name is unique within the domain. */
  name: string;
  /** A human-readable description of the designation and its intended use. */
  description?: string;
  /**
   * The classification of this designation. Valid values: MANAGED — System-defined designation.
   * USER_CREATED — User-created designation.
   */
  designationType?: DesignationTypeDesignationSummary;
  /**
   * Specifies whether deletion protection is enabled for this designation. When true,
   * DeleteDesignation is rejected until protection is disabled through UpdateDesignation.
   */
  deletionProtection: boolean;
  /** The identifier of the Amazon DataZone user who created the designation. */
  createdBy: string;
  /** The date and time when the designation was created. */
  createdAt?: string;
  /** The date and time when the designation was last updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const designationSummarySchema: Schema<DesignationSummary> = s.object<DesignationSummary>(
  {
    domainId: s.string(),
    id: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    designationType: s.optional(s.lazy(() => designationTypeDesignationSummarySchema)),
    deletionProtection: s.boolean(),
    createdBy: s.string(),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
