import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataFormSummarySchema, type MetadataFormSummary } from "./metadata-form-summary.js";
import {
  statusRejectSubscriptionRequestOutputSchema,
  type StatusRejectSubscriptionRequestOutput,
} from "./status-reject-subscription-request-output.js";
import { subscribedListingSchema, type SubscribedListing } from "./subscribed-listing.js";
import { subscribedPrincipalSchema, type SubscribedPrincipal } from "./subscribed-principal.js";

export type SubscriptionRequestSummary = {
  /** The identifier of the subscription request. */
  id: string;
  /** The Amazon DataZone user who created the subscription request. */
  createdBy: string;
  /** The identifier of the Amazon DataZone user who updated the subscription request. */
  updatedBy?: string;
  /** The identifier of the Amazon DataZone domain in which a subscription request exists. */
  domainId: string;
  /** The status of the subscription request. */
  status: StatusRejectSubscriptionRequestOutput;
  /** The timestamp of when a subscription request was created. */
  createdAt: Date;
  /** The timestamp of when the subscription request was updated. */
  updatedAt: Date;
  /** The reason for the subscription request. */
  requestReason: string;
  /** The principals included in the subscription request. */
  subscribedPrincipals: SubscribedPrincipal[];
  /** The listings included in the subscription request. */
  subscribedListings: SubscribedListing[];
  /** The identifier of the subscription request reviewer. */
  reviewerId?: string;
  /** The decision comment of the subscription request. */
  decisionComment?: string;
  /** The ID of the existing subscription. */
  existingSubscriptionId?: string;
  /** The summary of the metadata forms. */
  metadataFormsSummary?: MetadataFormSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionRequestSummarySchema: Schema<SubscriptionRequestSummary> =
  s.object<SubscriptionRequestSummary>(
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
      metadataFormsSummary: s.optional(s.array(s.lazy(() => metadataFormSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
