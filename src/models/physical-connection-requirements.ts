import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhysicalConnectionRequirements = {
  /** The subnet ID of the physical connection requirements of a connection. */
  subnetId?: string;
  /** The subnet ID list of the physical connection requirements of a connection. */
  subnetIdList?: string[];
  /** The group ID list of the physical connection requirements of a connection. */
  securityGroupIdList?: string[];
  /** The availability zone of the physical connection requirements of a connection. */
  availabilityZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const physicalConnectionRequirementsSchema: Schema<PhysicalConnectionRequirements> =
  s.object<PhysicalConnectionRequirements>(
    {
      subnetId: s.optional(s.string()),
      subnetIdList: s.optional(s.array(s.string())),
      securityGroupIdList: s.optional(s.array(s.string())),
      availabilityZone: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
