import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to be updated as part of the UpdateGlossary action. */
export const StatusVariantNvgvgb = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusVariantNvgvgb =
  | (typeof StatusVariantNvgvgb)[keyof typeof StatusVariantNvgvgb]
  | (string & {});

export const statusVariantNvgvgbSchema: EnumSchema<StatusVariantNvgvgb> =
  s.enumOf<StatusVariantNvgvgb>(StatusVariantNvgvgb);
