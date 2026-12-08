import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data lineage event status. */
export const EventStatus = {
  Requested: "REQUESTED",
  Processing: "PROCESSING",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type EventStatus = (typeof EventStatus)[keyof typeof EventStatus] | (string & {});

export const eventStatusSchema: EnumSchema<EventStatus> = s.enumOf<EventStatus>(EventStatus);
