import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  subscriptionGrantCreationModeSchema,
  type SubscriptionGrantCreationMode,
} from "./subscription-grant-creation-mode.js";
import { subscriptionTargetFormSchema, type SubscriptionTargetForm } from "./subscription-target-form.js";

export type GetSubscriptionTargetOutput = {
  /** The ID of the subscription target. */
  id: string;
  /** The authorized principals of the subscription target. */
  authorizedPrincipals: string[];
  /** The ID of the Amazon DataZone domain in which the subscription target exists. */
  domainId: string;
  /** The ID of the project associated with the subscription target. */
  projectId: string;
  /** The ID of the environment associated with the subscription target. */
  environmentId: string;
  /** The name of the subscription target. */
  name: string;
  /** The type of the subscription target. */
  type: string;
  /** The Amazon DataZone user who created the subscription target. */
  createdBy: string;
  /** The Amazon DataZone user who updated the subscription target. */
  updatedBy?: string;
  /** The timestamp of when the subscription target was created. */
  createdAt: Date;
  /** The timestamp of when the subscription target was updated. */
  updatedAt?: Date;
  /** The manage access role with which the subscription target was created. */
  manageAccessRole?: string;
  /** The asset types associated with the subscription target. */
  applicableAssetTypes: string[];
  /** The configuration of teh subscription target. */
  subscriptionTargetConfig: SubscriptionTargetForm[];
  /** The provider of the subscription target. */
  provider: string;
  /**
   * Determines the subscription grant creation mode for this target, defining if grants are
   * auto-created upon subscription approval or managed manually.
   */
  subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSubscriptionTargetOutputSchema: Schema<GetSubscriptionTargetOutput> =
  s.object<GetSubscriptionTargetOutput>(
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
