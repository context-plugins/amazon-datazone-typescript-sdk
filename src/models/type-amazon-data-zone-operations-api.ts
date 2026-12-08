import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of this data source run. */
export const TypeAmazonDataZoneOperationsApi = {
  Prioritized: "PRIORITIZED",
  Scheduled: "SCHEDULED",
} as const;
export type TypeAmazonDataZoneOperationsApi =
  | (typeof TypeAmazonDataZoneOperationsApi)[keyof typeof TypeAmazonDataZoneOperationsApi]
  | (string & {});

export const typeAmazonDataZoneOperationsApiSchema: EnumSchema<TypeAmazonDataZoneOperationsApi> =
  s.enumOf<TypeAmazonDataZoneOperationsApi>(TypeAmazonDataZoneOperationsApi);
