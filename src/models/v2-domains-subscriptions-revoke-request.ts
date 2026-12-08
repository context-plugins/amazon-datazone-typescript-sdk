import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsSubscriptionsRevokeRequest = {
  /** Specifies whether permissions are retained when the subscription is revoked. */
  retainPermissions?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsSubscriptionsRevokeRequestSchema: Schema<V2DomainsSubscriptionsRevokeRequest> =
  s.object<V2DomainsSubscriptionsRevokeRequest>(
    {
      retainPermissions: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
