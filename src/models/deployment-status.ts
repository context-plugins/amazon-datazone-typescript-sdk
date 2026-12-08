import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the last deployment of the environment. */
export const DeploymentStatus = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
  PendingDeployment: "PENDING_DEPLOYMENT",
} as const;
export type DeploymentStatus = (typeof DeploymentStatus)[keyof typeof DeploymentStatus] | (string & {});

export const deploymentStatusSchema: EnumSchema<DeploymentStatus> =
  s.enumOf<DeploymentStatus>(DeploymentStatus);
