import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventStatusSchema, type EventStatus } from "./event-status.js";

export type LineageInfo = {
  /** The data lineage event ID. */
  eventId?: string;
  /** The data lineage event status. */
  eventStatus?: EventStatus;
  /** The data lineage error message. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageInfoSchema: Schema<LineageInfo> = s.object<LineageInfo>(
  {
    eventId: s.optional(s.string()),
    eventStatus: s.optional(s.lazy(() => eventStatusSchema)),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
