import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The classification of this designation. Valid values: MANAGED — System-defined designation.
 * USER_CREATED — User-created designation.
 */
export const DesignationTypeDesignationSummary = {
  Managed: "MANAGED",
  UserCreated: "USER_CREATED",
} as const;
export type DesignationTypeDesignationSummary =
  | (typeof DesignationTypeDesignationSummary)[keyof typeof DesignationTypeDesignationSummary]
  | (string & {});

export const designationTypeDesignationSummarySchema: EnumSchema<DesignationTypeDesignationSummary> =
  s.enumOf<DesignationTypeDesignationSummary>(DesignationTypeDesignationSummary);
