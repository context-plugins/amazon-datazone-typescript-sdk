import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data product. */
export const StatusAmazonDataZoneDataProductsApi = {
  Created: "CREATED",
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
} as const;
export type StatusAmazonDataZoneDataProductsApi =
  | (typeof StatusAmazonDataZoneDataProductsApi)[keyof typeof StatusAmazonDataZoneDataProductsApi]
  | (string & {});

export const statusAmazonDataZoneDataProductsApiSchema: EnumSchema<StatusAmazonDataZoneDataProductsApi> =
  s.enumOf<StatusAmazonDataZoneDataProductsApi>(StatusAmazonDataZoneDataProductsApi);
