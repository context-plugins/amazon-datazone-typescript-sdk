import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  subscriptionGrantCreationModeSchema,
  type SubscriptionGrantCreationMode,
} from "./subscription-grant-creation-mode.js";
import { subscriptionTargetFormSchema, type SubscriptionTargetForm } from "./subscription-target-form.js";

export type UpdateSubscriptionTargetOutput = {
  /** Identifier of the subscription target that is to be updated. */
  id: string;
  /**
   * The authorized principals to be updated as part of the UpdateSubscriptionTarget action. Updates
   * are supported in batches of 5 at a time.
   */
  authorizedPrincipals: string[];
  /**
   * The identifier of the Amazon DataZone domain in which a subscription target is to be updated.
   */
  domainId: string;
  /** The identifier of the project in which a subscription target is to be updated. */
  projectId: string;
  /** The identifier of the environment in which a subscription target is to be updated. */
  environmentId: string;
  /** The name to be updated as part of the UpdateSubscriptionTarget action. */
  name: string;
  /** The type to be updated as part of the UpdateSubscriptionTarget action. */
  type: string;
  /** The Amazon DataZone user who created the subscription target. */
  createdBy: string;
  /** The Amazon DataZone user who updated the subscription target. */
  updatedBy?: string;
  /** The timestamp of when a subscription target was created. */
  createdAt: Date;
  /** The timestamp of when the subscription target was updated. */
  updatedAt?: Date;
  /** The manage access role to be updated as part of the UpdateSubscriptionTarget action. */
  manageAccessRole?: string;
  /** The applicable asset types to be updated as part of the UpdateSubscriptionTarget action. */
  applicableAssetTypes: string[];
  /** The configuration to be updated as part of the UpdateSubscriptionTarget action. */
  subscriptionTargetConfig: SubscriptionTargetForm[];
  /** The provider to be updated as part of the UpdateSubscriptionTarget action. */
  provider: string;
  /**
   * Determines the subscription grant creation mode for this target, defining if grants are
   * auto-created upon subscription approval or managed manually.
   */
  subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSubscriptionTargetOutputSchema: Schema<UpdateSubscriptionTargetOutput> =
  s.object<UpdateSubscriptionTargetOutput>(
    {
      id: s.string(),
      authorizedPrincipals: s.array(s.string()),
      domainId: s.string(),
      projectId: s.string(),
      environmentId: s.string(),
      name: s.string(),
      type: s.string(),
      createdBy: s.string(),
      updatedBy: s.optional(s.string()),
      createdAt: s.dateTime(),
      updatedAt: s.optional(s.dateTime()),
      manageAccessRole: s.optional(s.string()),
      applicableAssetTypes: s.array(s.string()),
      subscriptionTargetConfig: s.array(s.lazy(() => subscriptionTargetFormSchema)),
      provider: s.string(),
      subscriptionGrantCreationMode: s.optional(s.lazy(() => subscriptionGrantCreationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
