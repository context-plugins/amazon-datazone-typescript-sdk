import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The job type of a job run. */
export const JobTypeAmazonDataZoneRunsApi = {
  Lineage: "LINEAGE",
} as const;
export type JobTypeAmazonDataZoneRunsApi =
  | (typeof JobTypeAmazonDataZoneRunsApi)[keyof typeof JobTypeAmazonDataZoneRunsApi]
  | (string & {});

export const jobTypeAmazonDataZoneRunsApiSchema: EnumSchema<JobTypeAmazonDataZoneRunsApi> =
  s.enumOf<JobTypeAmazonDataZoneRunsApi>(JobTypeAmazonDataZoneRunsApi);
