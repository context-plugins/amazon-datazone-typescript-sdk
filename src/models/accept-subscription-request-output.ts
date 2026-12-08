import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import {
  statusAmazonDataZoneOperationsApiSchema,
  type StatusAmazonDataZoneOperationsApi,
} from "./status-amazon-data-zone-operations-api.js";
import { subscribedListingSchema, type SubscribedListing } from "./subscribed-listing.js";
import { subscribedPrincipalSchema, type SubscribedPrincipal } from "./subscribed-principal.js";

export type AcceptSubscriptionRequestOutput = {
  /** The identifier of the subscription request. */
  id: string;
  /** Specifies the Amazon DataZone user that accepted the specified subscription request. */
  createdBy: string;
  /** Specifies the Amazon DataZone user who updated the subscription request. */
  updatedBy?: string;
  /**
   * The unique identifier of the Amazon DataZone domain where the specified subscription request
   * was accepted.
   */
  domainId: string;
  /** Specifies the status of the subscription request. */
  status: StatusAmazonDataZoneOperationsApi;
  /** The timestamp that specifies when the subscription request was accepted. */
  createdAt: Date;
  /** Specifies the timestamp when subscription request was updated. */
  updatedAt: Date;
  /** Specifies the reason for requesting a subscription to the asset. */
  requestReason: string;
  /**
   * Specifies the Amazon DataZone users who are subscribed to the asset specified in the
   * subscription request.
   */
  subscribedPrincipals: SubscribedPrincipal[];
  /** Specifies the asset for which the subscription request was created. */
  subscribedListings: SubscribedListing[];
  /** Specifes the ID of the Amazon DataZone user who reviewed the subscription request. */
  reviewerId?: string;
  /** Specifies the reason for accepting the subscription request. */
  decisionComment?: string;
  /** The ID of the existing subscription. */
  existingSubscriptionId?: string;
  /** The metadata form in the subscription request. */
  metadataForms?: FormOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptSubscriptionRequestOutputSchema: Schema<AcceptSubscriptionRequestOutput> =
  s.object<AcceptSubscriptionRequestOutput>(
    {
      id: s.string(),
      createdBy: s.string(),
      updatedBy: s.optional(s.string()),
      domainId: s.string(),
      status: statusAmazonDataZoneOperationsApiSchema,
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
