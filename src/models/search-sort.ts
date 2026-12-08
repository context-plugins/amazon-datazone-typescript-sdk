import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderSchema, type Order } from "./order.js";

export type SearchSort = {
  /** The attribute detail of the way to sort search results. */
  attribute: string;
  /** The order detail of the wya to sort search results. */
  order?: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchSortSchema: Schema<SearchSort> = s.object<SearchSort>(
  {
    attribute: s.string(),
    order: s.optional(s.lazy(() => orderSchema)),
  },
  { additionalProperties: s.json() },
);
