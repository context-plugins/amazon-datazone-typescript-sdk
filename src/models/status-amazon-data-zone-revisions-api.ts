import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data product revision. */
export const StatusAmazonDataZoneRevisionsApi = {
  Created: "CREATED",
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
} as const;
export type StatusAmazonDataZoneRevisionsApi =
  | (typeof StatusAmazonDataZoneRevisionsApi)[keyof typeof StatusAmazonDataZoneRevisionsApi]
  | (string & {});

export const statusAmazonDataZoneRevisionsApiSchema: EnumSchema<StatusAmazonDataZoneRevisionsApi> =
  s.enumOf<StatusAmazonDataZoneRevisionsApi>(StatusAmazonDataZoneRevisionsApi);
