import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the project profile. */
export const StatusVariantIaslyb = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusVariantIaslyb =
  | (typeof StatusVariantIaslyb)[keyof typeof StatusVariantIaslyb]
  | (string & {});

export const statusVariantIaslybSchema: EnumSchema<StatusVariantIaslyb> =
  s.enumOf<StatusVariantIaslyb>(StatusVariantIaslyb);
