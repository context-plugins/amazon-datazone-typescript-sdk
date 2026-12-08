import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsNotebookRunsStopRequest = {
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsNotebookRunsStopRequestSchema: Schema<V2DomainsNotebookRunsStopRequest> =
  s.object<V2DomainsNotebookRunsStopRequest>(
    {
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
