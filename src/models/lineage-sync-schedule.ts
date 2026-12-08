import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LineageSyncSchedule = {
  /** The lineage sync schedule. */
  schedule?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageSyncScheduleSchema: Schema<LineageSyncSchedule> = s.object<LineageSyncSchedule>(
  {
    schedule: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
