import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  subscriptionGrantCreationModeSchema,
  type SubscriptionGrantCreationMode,
} from "./subscription-grant-creation-mode.js";
import { subscriptionTargetFormSchema, type SubscriptionTargetForm } from "./subscription-target-form.js";

export type V2DomainsEnvironmentsSubscriptionTargetsIdentifierRequest = {
  /** The name to be updated as part of the UpdateSubscriptionTarget action. */
  name?: string;
  /** The authorized principals to be updated as part of the UpdateSubscriptionTarget action. */
  authorizedPrincipals?: string[];
  /** The applicable asset types to be updated as part of the UpdateSubscriptionTarget action. */
  applicableAssetTypes?: string[];
  /** The configuration to be updated as part of the UpdateSubscriptionTarget action. */
  subscriptionTargetConfig?: SubscriptionTargetForm[];
  /** The manage access role to be updated as part of the UpdateSubscriptionTarget action. */
  manageAccessRole?: string;
  /** The provider to be updated as part of the UpdateSubscriptionTarget action. */
  provider?: string;
  /**
   * Determines the subscription grant creation mode for this target, defining if grants are
   * auto-created upon subscription approval or managed manually.
   */
  subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentsSubscriptionTargetsIdentifierRequestSchema: Schema<V2DomainsEnvironmentsSubscriptionTargetsIdentifierRequest> =
  s.object<V2DomainsEnvironmentsSubscriptionTargetsIdentifierRequest>(
    {
      name: s.optional(s.string()),
      authorizedPrincipals: s.optional(s.array(s.string())),
      applicableAssetTypes: s.optional(s.array(s.string())),
      subscriptionTargetConfig: s.optional(s.array(s.lazy(() => subscriptionTargetFormSchema))),
      manageAccessRole: s.optional(s.string()),
      provider: s.optional(s.string()),
      subscriptionGrantCreationMode: s.optional(s.lazy(() => subscriptionGrantCreationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
