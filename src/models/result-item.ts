import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineageNodeItemSchema, type LineageNodeItem } from "./lineage-node-item.js";

/** Exactly one member is set. */
export type ResultItem = {
  lineageNode?: LineageNodeItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultItemSchema: Schema<ResultItem> = s.object<ResultItem>(
  {
    lineageNode: s.optional(s.lazy(() => lineageNodeItemSchema)),
  },
  { additionalProperties: s.json() },
);
