import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRevokeSubscriptionOutputSchema,
  type StatusRevokeSubscriptionOutput,
} from "./status-revoke-subscription-output.js";
import { subscribedListingSchema, type SubscribedListing } from "./subscribed-listing.js";
import { subscribedPrincipalSchema, type SubscribedPrincipal } from "./subscribed-principal.js";

export type RevokeSubscriptionOutput = {
  /** The identifier of the revoked subscription. */
  id: string;
  /** The identifier of the user who revoked the subscription. */
  createdBy: string;
  /** The Amazon DataZone user who revoked the subscription. */
  updatedBy?: string;
  /** The identifier of the Amazon DataZone domain where you want to revoke a subscription. */
  domainId: string;
  /** The status of the revoked subscription. */
  status: StatusRevokeSubscriptionOutput;
  /** The timestamp of when the subscription was revoked. */
  createdAt: Date;
  /** The timestamp of when the subscription was revoked. */
  updatedAt: Date;
  /** Exactly one member is set. */
  subscribedPrincipal: SubscribedPrincipal;
  subscribedListing: SubscribedListing;
  /** The identifier of the subscription request for the revoked subscription. */
  subscriptionRequestId?: string;
  /** Specifies whether permissions are retained when the subscription is revoked. */
  retainPermissions?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokeSubscriptionOutputSchema: Schema<RevokeSubscriptionOutput> =
  s.object<RevokeSubscriptionOutput>(
    {
      id: s.string(),
      createdBy: s.string(),
      updatedBy: s.optional(s.string()),
      domainId: s.string(),
      status: statusRevokeSubscriptionOutputSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      subscribedPrincipal: subscribedPrincipalSchema,
      subscribedListing: subscribedListingSchema,
      subscriptionRequestId: s.optional(s.string()),
      retainPermissions: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
