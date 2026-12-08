import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the notebook export. */
export const StatusInprogress = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusInprogress = (typeof StatusInprogress)[keyof typeof StatusInprogress] | (string & {});

export const statusInprogressSchema: EnumSchema<StatusInprogress> =
  s.enumOf<StatusInprogress>(StatusInprogress);
