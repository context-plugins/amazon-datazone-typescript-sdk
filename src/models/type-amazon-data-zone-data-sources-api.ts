import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The search filter explresison type. */
export const TypeAmazonDataZoneDataSourcesApi = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type TypeAmazonDataZoneDataSourcesApi =
  | (typeof TypeAmazonDataZoneDataSourcesApi)[keyof typeof TypeAmazonDataZoneDataSourcesApi]
  | (string & {});

export const typeAmazonDataZoneDataSourcesApiSchema: EnumSchema<TypeAmazonDataZoneDataSourcesApi> =
  s.enumOf<TypeAmazonDataZoneDataSourcesApi>(TypeAmazonDataZoneDataSourcesApi);
