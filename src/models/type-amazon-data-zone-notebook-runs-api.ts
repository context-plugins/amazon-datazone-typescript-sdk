import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the trigger source. Valid values are MANUAL, SCHEDULED, and WORKFLOW. */
export const TypeAmazonDataZoneNotebookRunsApi = {
  Manual: "MANUAL",
  Scheduled: "SCHEDULED",
  Workflow: "WORKFLOW",
} as const;
export type TypeAmazonDataZoneNotebookRunsApi =
  | (typeof TypeAmazonDataZoneNotebookRunsApi)[keyof typeof TypeAmazonDataZoneNotebookRunsApi]
  | (string & {});

export const typeAmazonDataZoneNotebookRunsApiSchema: EnumSchema<TypeAmazonDataZoneNotebookRunsApi> =
  s.enumOf<TypeAmazonDataZoneNotebookRunsApi>(TypeAmazonDataZoneNotebookRunsApi);
