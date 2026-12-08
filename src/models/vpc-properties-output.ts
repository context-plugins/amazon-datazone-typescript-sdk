import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusVpcPropertiesOutputSchema,
  type StatusVpcPropertiesOutput,
} from "./status-vpc-properties-output.js";

export type VpcPropertiesOutput = {
  /** The identifier of the VPC. */
  vpcId: string;
  /** The subnet IDs of the VPC connection. */
  subnetIds: string[];
  /** The status of the VPC connection. */
  status: StatusVpcPropertiesOutput;
  /** The security group ID of the VPC connection. */
  securityGroupId?: string;
  /** The Amazon Web Services Glue connection names associated with the VPC connection. */
  glueConnectionNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPropertiesOutputSchema: Schema<VpcPropertiesOutput> = s.object<VpcPropertiesOutput>(
  {
    vpcId: s.string(),
    subnetIds: s.array(s.string()),
    status: statusVpcPropertiesOutputSchema,
    securityGroupId: s.optional(s.string()),
    glueConnectionNames: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
