import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineageSyncScheduleSchema, type LineageSyncSchedule } from "./lineage-sync-schedule.js";

export type RedshiftLineageSyncConfigurationInput = {
  /** Specifies whether the Amaon Redshift lineage sync configuration is enabled. */
  enabled?: boolean;
  schedule?: LineageSyncSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftLineageSyncConfigurationInputSchema: Schema<RedshiftLineageSyncConfigurationInput> =
  s.object<RedshiftLineageSyncConfigurationInput>(
    {
      enabled: s.optional(s.boolean()),
      schedule: s.optional(s.lazy(() => lineageSyncScheduleSchema)),
    },
    { additionalProperties: s.json() },
  );
