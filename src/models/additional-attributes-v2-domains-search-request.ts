import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AdditionalAttributesV2DomainsSearchRequest = {
  Forms: "FORMS",
  TimeSeriesDataPointForms: "TIME_SERIES_DATA_POINT_FORMS",
  TextMatchRationale: "TEXT_MATCH_RATIONALE",
} as const;
export type AdditionalAttributesV2DomainsSearchRequest =
  | (typeof AdditionalAttributesV2DomainsSearchRequest)[keyof typeof AdditionalAttributesV2DomainsSearchRequest]
  | (string & {});

export const additionalAttributesV2DomainsSearchRequestSchema: EnumSchema<AdditionalAttributesV2DomainsSearchRequest> =
  s.enumOf<AdditionalAttributesV2DomainsSearchRequest>(AdditionalAttributesV2DomainsSearchRequest);
