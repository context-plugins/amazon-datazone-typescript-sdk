import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RuleAction = {
  CreateListingChangeSet: "CREATE_LISTING_CHANGE_SET",
  CreateSubscriptionRequest: "CREATE_SUBSCRIPTION_REQUEST",
} as const;
export type RuleAction = (typeof RuleAction)[keyof typeof RuleAction] | (string & {});

export const ruleActionSchema: EnumSchema<RuleAction> = s.enumOf<RuleAction>(RuleAction);
