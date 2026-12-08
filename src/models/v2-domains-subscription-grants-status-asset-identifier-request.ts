import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureCauseSchema, type FailureCause } from "./failure-cause.js";
import {
  statusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequestSchema,
  type StatusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequest,
} from "./status-v2-domains-subscription-grants-status-asset-identifier-request.js";

export type V2DomainsSubscriptionGrantsStatusAssetIdentifierRequest = {
  /** The status to be updated as part of the UpdateSubscriptionGrantStatus action. */
  status: StatusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequest;
  failureCause?: FailureCause;
  /** The target name to be updated as part of the UpdateSubscriptionGrantStatus action. */
  targetName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsSubscriptionGrantsStatusAssetIdentifierRequestSchema: Schema<V2DomainsSubscriptionGrantsStatusAssetIdentifierRequest> =
  s.object<V2DomainsSubscriptionGrantsStatusAssetIdentifierRequest>(
    {
      status: statusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequestSchema,
      failureCause: s.optional(s.lazy(() => failureCauseSchema)),
      targetName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
