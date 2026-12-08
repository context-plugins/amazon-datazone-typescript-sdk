import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProgress = {
  /**
   * The number of projects that Amazon DataZone successfully deleted during the domain deletion.
   */
  successfullyDeletedProjectCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProgressSchema: Schema<DeleteProgress> = s.object<DeleteProgress>(
  {
    successfullyDeletedProjectCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
