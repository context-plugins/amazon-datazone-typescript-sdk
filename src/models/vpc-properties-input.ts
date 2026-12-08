import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcPropertiesInput = {
  /** The identifier of the VPC. Must match the pattern ^vpc-[a-z0-9]+$. Maximum length of 32. */
  vpcId: string;
  /** The subnet IDs of the VPC connection. You can specify between 1 and 16 subnet IDs. */
  subnetIds: string[];
  /**
   * The security group ID of the VPC connection. Must match the pattern ^sg-[a-z0-9]+$. Maximum
   * length of 32.
   */
  securityGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPropertiesInputSchema: Schema<VpcPropertiesInput> = s.object<VpcPropertiesInput>(
  {
    vpcId: s.string(),
    subnetIds: s.array(s.string()),
    securityGroupId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
