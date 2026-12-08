import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the specified Amazon DataZone domain. */
export const StatusGetDomainOutput = {
  Creating: "CREATING",
  Available: "AVAILABLE",
  CreationFailed: "CREATION_FAILED",
  Deleting: "DELETING",
  Deleted: "DELETED",
  DeletionFailed: "DELETION_FAILED",
} as const;
export type StatusGetDomainOutput =
  | (typeof StatusGetDomainOutput)[keyof typeof StatusGetDomainOutput]
  | (string & {});

export const statusGetDomainOutputSchema: EnumSchema<StatusGetDomainOutput> =
  s.enumOf<StatusGetDomainOutput>(StatusGetDomainOutput);
