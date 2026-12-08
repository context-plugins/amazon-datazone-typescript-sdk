import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The classification of this designation. Valid values: MANAGED — System-defined designations that
 * cannot be modified or deleted. USER_CREATED — Designations created through CreateDesignation.
 */
export const DesignationType = {
  Managed: "MANAGED",
  UserCreated: "USER_CREATED",
} as const;
export type DesignationType = (typeof DesignationType)[keyof typeof DesignationType] | (string & {});

export const designationTypeSchema: EnumSchema<DesignationType> = s.enumOf<DesignationType>(DesignationType);
