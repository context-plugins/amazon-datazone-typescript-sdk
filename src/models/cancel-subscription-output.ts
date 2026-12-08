import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCancelSubscriptionOutputSchema,
  type StatusCancelSubscriptionOutput,
} from "./status-cancel-subscription-output.js";
import { subscribedListingSchema, type SubscribedListing } from "./subscribed-listing.js";
import { subscribedPrincipalSchema, type SubscribedPrincipal } from "./subscribed-principal.js";

export type CancelSubscriptionOutput = {
  /** The identifier of the subscription. */
  id: string;
  /** Specifies the Amazon DataZone user who is cancelling the subscription. */
  createdBy: string;
  /** The Amazon DataZone user that cancelled the subscription. */
  updatedBy?: string;
  /**
   * The unique identifier of the Amazon DataZone domain where the subscription is being cancelled.
   */
  domainId: string;
  /** The status of the request to cancel the subscription. */
  status: StatusCancelSubscriptionOutput;
  /** The timestamp that specifies when the request to cancel the subscription was created. */
  createdAt: Date;
  /** The timestamp that specifies when the subscription was cancelled. */
  updatedAt: Date;
  /** Exactly one member is set. */
  subscribedPrincipal: SubscribedPrincipal;
  subscribedListing: SubscribedListing;
  /** The unique ID of the subscripton request for the subscription that is being cancelled. */
  subscriptionRequestId?: string;
  /**
   * Specifies whether the permissions to the asset are retained after the subscription is
   * cancelled.
   */
  retainPermissions?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSubscriptionOutputSchema: Schema<CancelSubscriptionOutput> =
  s.object<CancelSubscriptionOutput>(
    {
      id: s.string(),
      createdBy: s.string(),
      updatedBy: s.optional(s.string()),
      domainId: s.string(),
      status: statusCancelSubscriptionOutputSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      subscribedPrincipal: subscribedPrincipalSchema,
      subscribedListing: subscribedListingSchema,
      subscriptionRequestId: s.optional(s.string()),
      retainPermissions: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
