import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  subscriptionGrantCreationModeSchema,
  type SubscriptionGrantCreationMode,
} from "./subscription-grant-creation-mode.js";
import { subscriptionTargetFormSchema, type SubscriptionTargetForm } from "./subscription-target-form.js";

export type V2DomainsEnvironmentsSubscriptionTargetsRequest = {
  /** The name of the subscription target. */
  name: string;
  /** The type of the subscription target. */
  type: string;
  /** The configuration of the subscription target. */
  subscriptionTargetConfig: SubscriptionTargetForm[];
  /** The authorized principals of the subscription target. */
  authorizedPrincipals: string[];
  /** The manage access role that is used to create the subscription target. */
  manageAccessRole: string;
  /** The asset types that can be included in the subscription target. */
  applicableAssetTypes: string[];
  /** The provider of the subscription target. */
  provider?: string;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /**
   * Determines the subscription grant creation mode for this target, defining if grants are
   * auto-created upon subscription approval or managed manually.
   */
  subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentsSubscriptionTargetsRequestSchema: Schema<V2DomainsEnvironmentsSubscriptionTargetsRequest> =
  s.object<V2DomainsEnvironmentsSubscriptionTargetsRequest>(
    {
      name: s.string(),
      type: s.string(),
      subscriptionTargetConfig: s.array(s.lazy(() => subscriptionTargetFormSchema)),
      authorizedPrincipals: s.array(s.string()),
      manageAccessRole: s.string(),
      applicableAssetTypes: s.array(s.string()),
      provider: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      subscriptionGrantCreationMode: s.optional(s.lazy(() => subscriptionGrantCreationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
