import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The version of the domain. */
export const DomainVersionGetDomainOutput = {
  V1: "V1",
  V2: "V2",
} as const;
export type DomainVersionGetDomainOutput =
  | (typeof DomainVersionGetDomainOutput)[keyof typeof DomainVersionGetDomainOutput]
  | (string & {});

export const domainVersionGetDomainOutputSchema: EnumSchema<DomainVersionGetDomainOutput> =
  s.enumOf<DomainVersionGetDomainOutput>(DomainVersionGetDomainOutput);
