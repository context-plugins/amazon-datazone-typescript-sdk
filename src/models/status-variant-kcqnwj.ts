import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the group profile that is updated. */
export const StatusVariantKcqnwj = {
  Assigned: "ASSIGNED",
  NotAssigned: "NOT_ASSIGNED",
} as const;
export type StatusVariantKcqnwj =
  | (typeof StatusVariantKcqnwj)[keyof typeof StatusVariantKcqnwj]
  | (string & {});

export const statusVariantKcqnwjSchema: EnumSchema<StatusVariantKcqnwj> =
  s.enumOf<StatusVariantKcqnwj>(StatusVariantKcqnwj);
