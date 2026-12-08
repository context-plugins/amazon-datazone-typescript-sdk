import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processingStatusSchema, type ProcessingStatus } from "./processing-status.js";

export type DeleteLineageEventOutput = {
  /** The ID of the lineage event. */
  id?: string;
  /** The ID of the domain. */
  domainId?: string;
  /** The progressing status of the lineage event. */
  processingStatus?: ProcessingStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLineageEventOutputSchema: Schema<DeleteLineageEventOutput> =
  s.object<DeleteLineageEventOutput>(
    {
      id: s.optional(s.string()),
      domainId: s.optional(s.string()),
      processingStatus: s.optional(s.lazy(() => processingStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
