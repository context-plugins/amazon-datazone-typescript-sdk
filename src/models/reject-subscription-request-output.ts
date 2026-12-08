import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import {
  statusRejectSubscriptionRequestOutputSchema,
  type StatusRejectSubscriptionRequestOutput,
} from "./status-reject-subscription-request-output.js";
import { subscribedListingSchema, type SubscribedListing } from "./subscribed-listing.js";
import { subscribedPrincipalSchema, type SubscribedPrincipal } from "./subscribed-principal.js";

export type RejectSubscriptionRequestOutput = {
  /** The identifier of the subscription request that was rejected. */
  id: string;
  /** The timestamp of when the subscription request was rejected. */
  createdBy: string;
  /** The Amazon DataZone user who updated the subscription request. */
  updatedBy?: string;
  /**
   * The identifier of the Amazon DataZone domain in which the subscription request was rejected.
   */
  domainId: string;
  /** The status of the subscription request. */
  status: StatusRejectSubscriptionRequestOutput;
  /** The timestamp of when the subscription request was rejected. */
  createdAt: Date;
  /** The timestamp of when the subscription request was updated. */
  updatedAt: Date;
  /** The reason for the subscription request. */
  requestReason: string;
  /** The subscribed principals of the subscription request. */
  subscribedPrincipals: SubscribedPrincipal[];
  /** The subscribed listings of the subscription request. */
  subscribedListings: SubscribedListing[];
  /** The identifier of the subscription request reviewer. */
  reviewerId?: string;
  /** The decision comment of the rejected subscription request. */
  decisionComment?: string;
  /** The ID of the existing subscription. */
  existingSubscriptionId?: string;
  /** Metadata forms included in the subscription request. */
  metadataForms?: FormOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectSubscriptionRequestOutputSchema: Schema<RejectSubscriptionRequestOutput> =
  s.object<RejectSubscriptionRequestOutput>(
    {
      id: s.string(),
      createdBy: s.string(),
      updatedBy: s.optional(s.string()),
      domainId: s.string(),
      status: statusRejectSubscriptionRequestOutputSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      requestReason: s.string(),
      subscribedPrincipals: s.array(s.lazy(() => subscribedPrincipalSchema)),
      subscribedListings: s.array(s.lazy(() => subscribedListingSchema)),
      reviewerId: s.optional(s.string()),
      decisionComment: s.optional(s.string()),
      existingSubscriptionId: s.optional(s.string()),
      metadataForms: s.optional(s.array(s.lazy(() => formOutputSchema))),
    },
    { additionalProperties: s.json() },
  );
