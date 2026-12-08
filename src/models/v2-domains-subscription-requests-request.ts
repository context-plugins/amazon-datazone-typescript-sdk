import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceptedAssetScopeSchema, type AcceptedAssetScope } from "./accepted-asset-scope.js";
import { assetPermissionSchema, type AssetPermission } from "./asset-permission.js";
import { formInputSchema, type FormInput } from "./form-input.js";
import { subscribedListingInputSchema, type SubscribedListingInput } from "./subscribed-listing-input.js";
import {
  subscribedPrincipalInputSchema,
  type SubscribedPrincipalInput,
} from "./subscribed-principal-input.js";

export type V2DomainsSubscriptionRequestsRequest = {
  /** The Amazon DataZone principals for whom the subscription request is created. */
  subscribedPrincipals: SubscribedPrincipalInput[];
  /** The published asset for which the subscription grant is to be created. */
  subscribedListings: SubscribedListingInput[];
  /** The reason for the subscription request. */
  requestReason: string;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** The metadata form included in the subscription request. */
  metadataForms?: FormInput[];
  /** The asset permissions of the subscription request. */
  assetPermissions?: AssetPermission[];
  /** The asset scopes of the subscription request. */
  assetScopes?: AcceptedAssetScope[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsSubscriptionRequestsRequestSchema: Schema<V2DomainsSubscriptionRequestsRequest> =
  s.object<V2DomainsSubscriptionRequestsRequest>(
    {
      subscribedPrincipals: s.array(s.lazy(() => subscribedPrincipalInputSchema)),
      subscribedListings: s.array(s.lazy(() => subscribedListingInputSchema)),
      requestReason: s.string(),
      clientToken: s.optional(s.string()),
      metadataForms: s.optional(s.array(s.lazy(() => formInputSchema))),
      assetPermissions: s.optional(s.array(s.lazy(() => assetPermissionSchema))),
      assetScopes: s.optional(s.array(s.lazy(() => acceptedAssetScopeSchema))),
    },
    { additionalProperties: s.json() },
  );
