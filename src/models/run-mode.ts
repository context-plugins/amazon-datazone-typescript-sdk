import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode of the job run. */
export const RunMode = {
  Scheduled: "SCHEDULED",
  OnDemand: "ON_DEMAND",
} as const;
export type RunMode = (typeof RunMode)[keyof typeof RunMode] | (string & {});

export const runModeSchema: EnumSchema<RunMode> = s.enumOf<RunMode>(RunMode);
