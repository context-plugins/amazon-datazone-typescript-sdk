import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import {
  statusRejectSubscriptionRequestOutputSchema,
  type StatusRejectSubscriptionRequestOutput,
} from "./status-reject-subscription-request-output.js";
import { subscribedListingSchema, type SubscribedListing } from "./subscribed-listing.js";
import { subscribedPrincipalSchema, type SubscribedPrincipal } from "./subscribed-principal.js";

export type CreateSubscriptionRequestOutput = {
  /** The ID of the subscription request. */
  id: string;
  /** The Amazon DataZone user who created the subscription request. */
  createdBy: string;
  /** The Amazon DataZone user who updated the subscription request. */
  updatedBy?: string;
  /** The ID of the Amazon DataZone domain in whcih the subscription request is created. */
  domainId: string;
  /** The status of the subscription request. */
  status: StatusRejectSubscriptionRequestOutput;
  /** A timestamp of when the subscription request is created. */
  createdAt: Date;
  /** The timestamp of when the subscription request was updated. */
  updatedAt: Date;
  /** The reason for the subscription request. */
  requestReason: string;
  /** The subscribed principals of the subscription request. */
  subscribedPrincipals: SubscribedPrincipal[];
  /** The published asset for which the subscription grant is to be created. */
  subscribedListings: SubscribedListing[];
  /** The ID of the reviewer of the subscription request. */
  reviewerId?: string;
  /** The decision comment of the subscription request. */
  decisionComment?: string;
  /** The ID of the existing subscription. */
  existingSubscriptionId?: string;
  /** The metadata form included in the subscription request. */
  metadataForms?: FormOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSubscriptionRequestOutputSchema: Schema<CreateSubscriptionRequestOutput> =
  s.object<CreateSubscriptionRequestOutput>(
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
