import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openLineageRunEventSummarySchema,
  type OpenLineageRunEventSummary,
} from "./open-lineage-run-event-summary.js";

/** Exactly one member is set. */
export type EventSummary = {
  openLineageRunEventSummary?: OpenLineageRunEventSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSummarySchema: Schema<EventSummary> = s.object<EventSummary>(
  {
    openLineageRunEventSummary: s.optional(s.lazy(() => openLineageRunEventSummarySchema)),
  },
  { additionalProperties: s.json() },
);
