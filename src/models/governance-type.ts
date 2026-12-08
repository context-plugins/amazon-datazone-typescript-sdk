import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The governance type of the Spark EMR. */
export const GovernanceType = {
  AwsManaged: "AWS_MANAGED",
  UserManaged: "USER_MANAGED",
} as const;
export type GovernanceType = (typeof GovernanceType)[keyof typeof GovernanceType] | (string & {});

export const governanceTypeSchema: EnumSchema<GovernanceType> = s.enumOf<GovernanceType>(GovernanceType);
