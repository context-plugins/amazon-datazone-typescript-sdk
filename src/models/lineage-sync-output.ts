import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timezoneSchema, type Timezone } from "./timezone.js";

export type LineageSyncOutput = {
  /** The ID of the lineage sync job. */
  lineageJobId?: string;
  /** The timezone of the lineage sync schedule. */
  timezone?: Timezone;
  /** Specifies whether lineage sync is enabled. */
  enabled?: boolean;
  /** The schedule of the lineage sync. */
  schedule?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageSyncOutputSchema: Schema<LineageSyncOutput> = s.object<LineageSyncOutput>(
  {
    lineageJobId: s.optional(s.string()),
    timezone: s.optional(s.lazy(() => timezoneSchema)),
    enabled: s.optional(s.boolean()),
    schedule: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
