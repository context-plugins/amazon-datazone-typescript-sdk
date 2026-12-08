import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSummarySchema, type EventSummary } from "./event-summary.js";
import {
  processingStatusLineageEventSummarySchema,
  type ProcessingStatusLineageEventSummary,
} from "./processing-status-lineage-event-summary.js";

export type LineageEventSummary = {
  /** The ID of the data lineage event. */
  id?: string;
  /** The domain ID of the lineage event. */
  domainId?: string;
  /** The processing status of the data lineage event. */
  processingStatus?: ProcessingStatusLineageEventSummary;
  /** The time of the data lineage event. */
  eventTime?: string;
  /** Exactly one member is set. */
  eventSummary?: EventSummary;
  /** The user who created the data lineage event. */
  createdBy?: string;
  /** The timestamp at which data lineage event was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageEventSummarySchema: Schema<LineageEventSummary> = s.object<LineageEventSummary>(
  {
    id: s.optional(s.string()),
    domainId: s.optional(s.string()),
    processingStatus: s.optional(s.lazy(() => processingStatusLineageEventSummarySchema)),
    eventTime: s.optional(s.string()),
    eventSummary: s.optional(s.lazy(() => eventSummarySchema)),
    createdBy: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
