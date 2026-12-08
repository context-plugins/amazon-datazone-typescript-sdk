import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines the subscription grant creation mode for this target, defining if grants are
 * auto-created upon subscription approval or managed manually.
 */
export const SubscriptionGrantCreationMode = {
  Automatic: "AUTOMATIC",
  Manual: "MANUAL",
} as const;
export type SubscriptionGrantCreationMode =
  | (typeof SubscriptionGrantCreationMode)[keyof typeof SubscriptionGrantCreationMode]
  | (string & {});

export const subscriptionGrantCreationModeSchema: EnumSchema<SubscriptionGrantCreationMode> =
  s.enumOf<SubscriptionGrantCreationMode>(SubscriptionGrantCreationMode);
