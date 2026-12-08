import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the project. */
export const ProjectStatusVariantUyysya = {
  Active: "ACTIVE",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Moving: "MOVING",
} as const;
export type ProjectStatusVariantUyysya =
  | (typeof ProjectStatusVariantUyysya)[keyof typeof ProjectStatusVariantUyysya]
  | (string & {});

export const projectStatusVariantUyysyaSchema: EnumSchema<ProjectStatusVariantUyysya> =
  s.enumOf<ProjectStatusVariantUyysya>(ProjectStatusVariantUyysya);
