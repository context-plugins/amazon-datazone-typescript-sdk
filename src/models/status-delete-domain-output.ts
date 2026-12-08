import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the domain. */
export const StatusDeleteDomainOutput = {
  Creating: "CREATING",
  Available: "AVAILABLE",
  CreationFailed: "CREATION_FAILED",
  Deleting: "DELETING",
  Deleted: "DELETED",
  DeletionFailed: "DELETION_FAILED",
} as const;
export type StatusDeleteDomainOutput =
  | (typeof StatusDeleteDomainOutput)[keyof typeof StatusDeleteDomainOutput]
  | (string & {});

export const statusDeleteDomainOutputSchema: EnumSchema<StatusDeleteDomainOutput> =
  s.enumOf<StatusDeleteDomainOutput>(StatusDeleteDomainOutput);
