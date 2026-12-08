import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UsageRestriction = {
  AssetGovernedTerms: "ASSET_GOVERNED_TERMS",
} as const;
export type UsageRestriction = (typeof UsageRestriction)[keyof typeof UsageRestriction] | (string & {});

export const usageRestrictionSchema: EnumSchema<UsageRestriction> =
  s.enumOf<UsageRestriction>(UsageRestriction);
