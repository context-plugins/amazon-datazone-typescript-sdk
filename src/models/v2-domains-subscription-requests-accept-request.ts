import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceptedAssetScopeSchema, type AcceptedAssetScope } from "./accepted-asset-scope.js";
import { assetPermissionSchema, type AssetPermission } from "./asset-permission.js";

export type V2DomainsSubscriptionRequestsAcceptRequest = {
  /** A description that specifies the reason for accepting the specified subscription request. */
  decisionComment?: string;
  /** The asset scopes of the accept subscription request. */
  assetScopes?: AcceptedAssetScope[];
  /** The asset permissions of the accept subscription request. */
  assetPermissions?: AssetPermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsSubscriptionRequestsAcceptRequestSchema: Schema<V2DomainsSubscriptionRequestsAcceptRequest> =
  s.object<V2DomainsSubscriptionRequestsAcceptRequest>(
    {
      decisionComment: s.optional(s.string()),
      assetScopes: s.optional(s.array(s.lazy(() => acceptedAssetScopeSchema))),
      assetPermissions: s.optional(s.array(s.lazy(() => assetPermissionSchema))),
    },
    { additionalProperties: s.json() },
  );
