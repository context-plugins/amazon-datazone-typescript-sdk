import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The deployment mode of the environment. */
export const DeploymentMode = {
  OnCreate: "ON_CREATE",
  OnDemand: "ON_DEMAND",
} as const;
export type DeploymentMode = (typeof DeploymentMode)[keyof typeof DeploymentMode] | (string & {});

export const deploymentModeSchema: EnumSchema<DeploymentMode> = s.enumOf<DeploymentMode>(DeploymentMode);
