import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processingStatusSchema, type ProcessingStatus } from "./processing-status.js";

export type GetLineageEventOutput = {
  /** The ID of the domain. */
  domainId?: string;
  /** The ID of the lineage event. */
  id?: string;
  /** The lineage event details. */
  event?: string;
  /** The user who created the lineage event. */
  createdBy?: string;
  /** The progressing status of the lineage event. */
  processingStatus?: ProcessingStatus;
  /** The time of the lineage event. */
  eventTime?: string;
  /** The timestamp of when the lineage event was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLineageEventOutputSchema: Schema<GetLineageEventOutput> = s.object<GetLineageEventOutput>(
  {
    domainId: s.optional(s.string()),
    id: s.optional(s.string()),
    event: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    processingStatus: s.optional(s.lazy(() => processingStatusSchema)),
    eventTime: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
