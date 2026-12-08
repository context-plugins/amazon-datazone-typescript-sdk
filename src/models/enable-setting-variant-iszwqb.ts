import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The enable setting to be updated as part of the UpdateDataSource action. */
export const EnableSettingVariantIszwqb = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type EnableSettingVariantIszwqb =
  | (typeof EnableSettingVariantIszwqb)[keyof typeof EnableSettingVariantIszwqb]
  | (string & {});

export const enableSettingVariantIszwqbSchema: EnumSchema<EnableSettingVariantIszwqb> =
  s.enumOf<EnableSettingVariantIszwqb>(EnableSettingVariantIszwqb);
