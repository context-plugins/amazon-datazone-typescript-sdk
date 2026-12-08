import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The version of the domain that is created. */
export const DomainVersion = {
  V1: "V1",
  V2: "V2",
} as const;
export type DomainVersion = (typeof DomainVersion)[keyof typeof DomainVersion] | (string & {});

export const domainVersionSchema: EnumSchema<DomainVersion> = s.enumOf<DomainVersion>(DomainVersion);
