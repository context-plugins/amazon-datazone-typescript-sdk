import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusApprovedSchema, type StatusApproved } from "./status-approved.js";
import { subscribedListingSchema, type SubscribedListing } from "./subscribed-listing.js";
import { subscribedPrincipalSchema, type SubscribedPrincipal } from "./subscribed-principal.js";

export type GetSubscriptionOutput = {
  /** The ID of the subscription. */
  id: string;
  /** The Amazon DataZone user who created the subscription. */
  createdBy: string;
  /** The Amazon DataZone user who updated the subscription. */
  updatedBy?: string;
  /** The ID of the Amazon DataZone domain in which the subscription exists. */
  domainId: string;
  /** The status of the subscription. */
  status: StatusApproved;
  /** The timestamp of when the subscription was created. */
  createdAt: Date;
  /** The timestamp of when the subscription was updated. */
  updatedAt: Date;
  /** Exactly one member is set. */
  subscribedPrincipal: SubscribedPrincipal;
  subscribedListing: SubscribedListing;
  /** The ID of the subscription request. */
  subscriptionRequestId?: string;
  /** The retain permissions of the subscription. */
  retainPermissions?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSubscriptionOutputSchema: Schema<GetSubscriptionOutput> = s.object<GetSubscriptionOutput>(
  {
    id: s.string(),
    createdBy: s.string(),
    updatedBy: s.optional(s.string()),
    domainId: s.string(),
    status: statusApprovedSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    subscribedPrincipal: subscribedPrincipalSchema,
    subscribedListing: subscribedListingSchema,
    subscriptionRequestId: s.optional(s.string()),
    retainPermissions: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
