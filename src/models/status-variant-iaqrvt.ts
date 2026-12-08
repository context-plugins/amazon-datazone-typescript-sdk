import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a project profile. */
export const StatusVariantIaqrvt = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusVariantIaqrvt =
  | (typeof StatusVariantIaqrvt)[keyof typeof StatusVariantIaqrvt]
  | (string & {});

export const statusVariantIaqrvtSchema: EnumSchema<StatusVariantIaqrvt> =
  s.enumOf<StatusVariantIaqrvt>(StatusVariantIaqrvt);
