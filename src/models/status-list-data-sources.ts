import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListDataSources = {
  Creating: "CREATING",
  FailedCreation: "FAILED_CREATION",
  Ready: "READY",
  Updating: "UPDATING",
  FailedUpdate: "FAILED_UPDATE",
  Running: "RUNNING",
  Deleting: "DELETING",
  FailedDeletion: "FAILED_DELETION",
} as const;
export type StatusListDataSources =
  | (typeof StatusListDataSources)[keyof typeof StatusListDataSources]
  | (string & {});

export const statusListDataSourcesSchema: EnumSchema<StatusListDataSources> =
  s.enumOf<StatusListDataSources>(StatusListDataSources);
