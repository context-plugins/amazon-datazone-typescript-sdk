import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequest = {
  /** The reason for the UpdateSubscriptionRequest action. */
  requestReason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequestSchema: Schema<V2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequest> =
  s.object<V2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequest>(
    {
      requestReason: s.string(),
    },
    { additionalProperties: s.json() },
  );
