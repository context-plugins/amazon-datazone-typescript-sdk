import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTypeSchema, type EventType } from "./event-type.js";
import { nameIdentifierSchema, type NameIdentifier } from "./name-identifier.js";

export type OpenLineageRunEventSummary = {
  /** The event type of the open lineage run event summary. */
  eventType?: EventType;
  /** The runID of the open lineage run event summary. */
  runId?: string;
  job?: NameIdentifier;
  /** The inputs of the open lineage run event summary. */
  inputs?: NameIdentifier[];
  /** The outputs of the open lineage run event summary. */
  outputs?: NameIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openLineageRunEventSummarySchema: Schema<OpenLineageRunEventSummary> =
  s.object<OpenLineageRunEventSummary>(
    {
      eventType: s.optional(s.lazy(() => eventTypeSchema)),
      runId: s.optional(s.string()),
      job: s.optional(s.lazy(() => nameIdentifierSchema)),
      inputs: s.optional(s.array(s.lazy(() => nameIdentifierSchema))),
      outputs: s.optional(s.array(s.lazy(() => nameIdentifierSchema))),
    },
    { additionalProperties: s.json() },
  );
