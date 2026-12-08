import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListDomains = {
  Creating: "CREATING",
  Available: "AVAILABLE",
  CreationFailed: "CREATION_FAILED",
  Deleting: "DELETING",
  Deleted: "DELETED",
  DeletionFailed: "DELETION_FAILED",
} as const;
export type StatusListDomains = (typeof StatusListDomains)[keyof typeof StatusListDomains] | (string & {});

export const statusListDomainsSchema: EnumSchema<StatusListDomains> =
  s.enumOf<StatusListDomains>(StatusListDomains);
