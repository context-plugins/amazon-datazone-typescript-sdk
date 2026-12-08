import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsDataSourcesRunsRequest = {
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDataSourcesRunsRequestSchema: Schema<V2DomainsDataSourcesRunsRequest> =
  s.object<V2DomainsDataSourcesRunsRequest>(
    {
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
