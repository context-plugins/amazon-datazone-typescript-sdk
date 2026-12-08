import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonDataZoneNotebookRunsApiSchema,
  type TypeAmazonDataZoneNotebookRunsApi,
} from "./type-amazon-data-zone-notebook-runs-api.js";

export type TriggerSource = {
  /** The type of the trigger source. Valid values are MANUAL, SCHEDULED, and WORKFLOW. */
  type?: TypeAmazonDataZoneNotebookRunsApi;
  /** The name of the trigger source. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerSourceSchema: Schema<TriggerSource> = s.object<TriggerSource>(
  {
    type: s.optional(s.lazy(() => typeAmazonDataZoneNotebookRunsApiSchema)),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
