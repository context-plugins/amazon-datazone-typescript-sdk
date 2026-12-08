import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The domain version. */
export const DomainVersionDomainSummary = {
  V1: "V1",
  V2: "V2",
} as const;
export type DomainVersionDomainSummary =
  | (typeof DomainVersionDomainSummary)[keyof typeof DomainVersionDomainSummary]
  | (string & {});

export const domainVersionDomainSummarySchema: EnumSchema<DomainVersionDomainSummary> =
  s.enumOf<DomainVersionDomainSummary>(DomainVersionDomainSummary);
