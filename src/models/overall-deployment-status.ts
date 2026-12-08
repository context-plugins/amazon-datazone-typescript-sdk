import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall deployment status of the environment. */
export const OverallDeploymentStatus = {
  PendingDeployment: "PENDING_DEPLOYMENT",
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  FailedValidation: "FAILED_VALIDATION",
  FailedDeployment: "FAILED_DEPLOYMENT",
} as const;
export type OverallDeploymentStatus =
  | (typeof OverallDeploymentStatus)[keyof typeof OverallDeploymentStatus]
  | (string & {});

export const overallDeploymentStatusSchema: EnumSchema<OverallDeploymentStatus> =
  s.enumOf<OverallDeploymentStatus>(OverallDeploymentStatus);
