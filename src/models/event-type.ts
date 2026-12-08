import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event type of the open lineage run event summary. */
export const EventType = {
  Start: "START",
  Running: "RUNNING",
  Complete: "COMPLETE",
  Abort: "ABORT",
  Fail: "FAIL",
  Other: "OTHER",
} as const;
export type EventType = (typeof EventType)[keyof typeof EventType] | (string & {});

export const eventTypeSchema: EnumSchema<EventType> = s.enumOf<EventType>(EventType);
