import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscribedListingItemSchema, type SubscribedListingItem } from "./subscribed-listing-item.js";

export type SubscribedListing = {
  /** The identifier of the published asset for which the subscription grant is created. */
  id: string;
  /** The revision of the published asset for which the subscription grant is created. */
  revision?: string;
  /** The name of the published asset for which the subscription grant is created. */
  name: string;
  /** The description of the published asset for which the subscription grant is created. */
  description: string;
  /** Exactly one member is set. */
  item: SubscribedListingItem;
  /**
   * The identifier of the project of the published asset for which the subscription grant is
   * created.
   */
  ownerProjectId: string;
  /**
   * The name of the project that owns the published asset for which the subscription grant is
   * created.
   */
  ownerProjectName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedListingSchema: Schema<SubscribedListing> = s.object<SubscribedListing>(
  {
    id: s.string(),
    revision: s.optional(s.string()),
    name: s.string(),
    description: s.string(),
    item: subscribedListingItemSchema,
    ownerProjectId: s.string(),
    ownerProjectName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
