import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action of the rule. */
export const ActionAmazonDataZoneOperationsApi = {
  CreateListingChangeSet: "CREATE_LISTING_CHANGE_SET",
  CreateSubscriptionRequest: "CREATE_SUBSCRIPTION_REQUEST",
} as const;
export type ActionAmazonDataZoneOperationsApi =
  | (typeof ActionAmazonDataZoneOperationsApi)[keyof typeof ActionAmazonDataZoneOperationsApi]
  | (string & {});

export const actionAmazonDataZoneOperationsApiSchema: EnumSchema<ActionAmazonDataZoneOperationsApi> =
  s.enumOf<ActionAmazonDataZoneOperationsApi>(ActionAmazonDataZoneOperationsApi);
