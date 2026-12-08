import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Amazon DataZone project that was created. */
export const ProjectStatus = {
  Active: "ACTIVE",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Moving: "MOVING",
} as const;
export type ProjectStatus = (typeof ProjectStatus)[keyof typeof ProjectStatus] | (string & {});

export const projectStatusSchema: EnumSchema<ProjectStatus> = s.enumOf<ProjectStatus>(ProjectStatus);
