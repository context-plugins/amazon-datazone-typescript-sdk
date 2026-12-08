import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LineageNodeReference = {
  /** The ID of the data lineage node. */
  id?: string;
  /** The event timestamp of the data lineage node. */
  eventTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageNodeReferenceSchema: Schema<LineageNodeReference> = s.object<LineageNodeReference>(
  {
    id: s.optional(s.string()),
    eventTimestamp: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
