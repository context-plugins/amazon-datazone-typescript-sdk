import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineageSyncScheduleSchema, type LineageSyncSchedule } from "./lineage-sync-schedule.js";

export type RedshiftLineageSyncConfigurationOutput = {
  /** The lineage job ID of the Amaon Redshift lineage sync configuration. */
  lineageJobId?: string;
  /** Specifies whether the Amaon Redshift lineage sync configuration is enabled. */
  enabled?: boolean;
  schedule?: LineageSyncSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftLineageSyncConfigurationOutputSchema: Schema<RedshiftLineageSyncConfigurationOutput> =
  s.object<RedshiftLineageSyncConfigurationOutput>(
    {
      lineageJobId: s.optional(s.string()),
      enabled: s.optional(s.boolean()),
      schedule: s.optional(s.lazy(() => lineageSyncScheduleSchema)),
    },
    { additionalProperties: s.json() },
  );
