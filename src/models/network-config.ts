import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkAccessTypeSchema, type NetworkAccessType } from "./network-access-type.js";

export type NetworkConfig = {
  /**
   * The network access type for the notebook run. Valid values are PUBLIC_INTERNET_ONLY and
   * VPC_ONLY.
   */
  networkAccessType: NetworkAccessType;
  /**
   * The identifier of the VPC for the notebook run. This is required when the network access type
   * is VPC_ONLY.
   */
  vpcId?: string;
  /** The identifiers of the subnets for the notebook run. You can specify up to 10 subnets. */
  subnetIds?: string[];
  /**
   * The identifiers of the security groups for the notebook run. You can specify up to 5 security
   * groups.
   */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkConfigSchema: Schema<NetworkConfig> = s.object<NetworkConfig>(
  {
    networkAccessType: networkAccessTypeSchema,
    vpcId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
