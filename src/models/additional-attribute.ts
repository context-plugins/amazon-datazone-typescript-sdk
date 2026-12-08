import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AdditionalAttribute = {
  Forms: "FORMS",
  TimeSeriesDataPointForms: "TIME_SERIES_DATA_POINT_FORMS",
  TextMatchRationale: "TEXT_MATCH_RATIONALE",
} as const;
export type AdditionalAttribute =
  | (typeof AdditionalAttribute)[keyof typeof AdditionalAttribute]
  | (string & {});

export const additionalAttributeSchema: EnumSchema<AdditionalAttribute> =
  s.enumOf<AdditionalAttribute>(AdditionalAttribute);
