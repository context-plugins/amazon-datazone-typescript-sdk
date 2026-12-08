import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The network access type for the notebook run. Valid values are PUBLIC_INTERNET_ONLY and VPC_ONLY.
 */
export const NetworkAccessType = {
  PublicInternetOnly: "PUBLIC_INTERNET_ONLY",
  VpcOnly: "VPC_ONLY",
} as const;
export type NetworkAccessType = (typeof NetworkAccessType)[keyof typeof NetworkAccessType] | (string & {});

export const networkAccessTypeSchema: EnumSchema<NetworkAccessType> =
  s.enumOf<NetworkAccessType>(NetworkAccessType);
