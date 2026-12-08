import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the status of the subscription request. */
export const StatusAmazonDataZoneOperationsApi = {
  Pending: "PENDING",
  Accepted: "ACCEPTED",
  Rejected: "REJECTED",
} as const;
export type StatusAmazonDataZoneOperationsApi =
  | (typeof StatusAmazonDataZoneOperationsApi)[keyof typeof StatusAmazonDataZoneOperationsApi]
  | (string & {});

export const statusAmazonDataZoneOperationsApiSchema: EnumSchema<StatusAmazonDataZoneOperationsApi> =
  s.enumOf<StatusAmazonDataZoneOperationsApi>(StatusAmazonDataZoneOperationsApi);
