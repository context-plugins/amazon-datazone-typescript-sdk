import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of this data source run. */
export const StatusGetDataSourceRunOutput = {
  Requested: "REQUESTED",
  Running: "RUNNING",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Success: "SUCCESS",
} as const;
export type StatusGetDataSourceRunOutput =
  | (typeof StatusGetDataSourceRunOutput)[keyof typeof StatusGetDataSourceRunOutput]
  | (string & {});

export const statusGetDataSourceRunOutputSchema: EnumSchema<StatusGetDataSourceRunOutput> =
  s.enumOf<StatusGetDataSourceRunOutput>(StatusGetDataSourceRunOutput);
