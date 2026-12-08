import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of single sign-on in Amazon DataZone. */
export const TypeAmazonDataZoneDomainsApi = {
  IamIdc: "IAM_IDC",
  Disabled: "DISABLED",
} as const;
export type TypeAmazonDataZoneDomainsApi =
  | (typeof TypeAmazonDataZoneDomainsApi)[keyof typeof TypeAmazonDataZoneDomainsApi]
  | (string & {});

export const typeAmazonDataZoneDomainsApiSchema: EnumSchema<TypeAmazonDataZoneDomainsApi> =
  s.enumOf<TypeAmazonDataZoneDomainsApi>(TypeAmazonDataZoneDomainsApi);
