import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of this Amazon DataZone metadata form type. */
export const StatusV2DomainsFormTypesRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusV2DomainsFormTypesRequest =
  | (typeof StatusV2DomainsFormTypesRequest)[keyof typeof StatusV2DomainsFormTypesRequest]
  | (string & {});

export const statusV2DomainsFormTypesRequestSchema: EnumSchema<StatusV2DomainsFormTypesRequest> =
  s.enumOf<StatusV2DomainsFormTypesRequest>(StatusV2DomainsFormTypesRequest);
