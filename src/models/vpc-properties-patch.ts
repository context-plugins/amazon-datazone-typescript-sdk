import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcPropertiesPatch = {
  /** The identifier of the VPC. */
  vpcId?: string;
  /** The subnet IDs of the VPC connection. */
  subnetIds?: string[];
  /** The security group ID of the VPC connection. */
  securityGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPropertiesPatchSchema: Schema<VpcPropertiesPatch> = s.object<VpcPropertiesPatch>(
  {
    vpcId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    securityGroupId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
