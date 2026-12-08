import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListAssetFilters = {
  Valid: "VALID",
  Invalid: "INVALID",
} as const;
export type StatusListAssetFilters =
  | (typeof StatusListAssetFilters)[keyof typeof StatusListAssetFilters]
  | (string & {});

export const statusListAssetFiltersSchema: EnumSchema<StatusListAssetFilters> =
  s.enumOf<StatusListAssetFilters>(StatusListAssetFilters);
