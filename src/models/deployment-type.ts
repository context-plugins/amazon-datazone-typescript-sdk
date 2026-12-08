import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the last deployment of the environment. */
export const DeploymentType = {
  Create: "CREATE",
  Update: "UPDATE",
  Delete: "DELETE",
} as const;
export type DeploymentType = (typeof DeploymentType)[keyof typeof DeploymentType] | (string & {});

export const deploymentTypeSchema: EnumSchema<DeploymentType> = s.enumOf<DeploymentType>(DeploymentType);
