import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantedEntitySchema, type GrantedEntity } from "./granted-entity.js";
import {
  statusUpdateSubscriptionGrantStatusOutputSchema,
  type StatusUpdateSubscriptionGrantStatusOutput,
} from "./status-update-subscription-grant-status-output.js";
import { subscribedAssetSchema, type SubscribedAsset } from "./subscribed-asset.js";

export type UpdateSubscriptionGrantStatusOutput = {
  /** The identifier of the subscription grant. */
  id: string;
  /** The Amazon DataZone domain user who created the subscription grant status. */
  createdBy: string;
  /** The Amazon DataZone user who updated the subscription grant status. */
  updatedBy?: string;
  /**
   * The identifier of the Amazon DataZone domain in which a subscription grant status is to be
   * updated.
   */
  domainId: string;
  /** The timestamp of when the subscription grant status was created. */
  createdAt: Date;
  /** The timestamp of when the subscription grant status is to be updated. */
  updatedAt: Date;
  /** The ID of the environment in which the subscription grant is updated. */
  environmentId?: string;
  /** The identifier of the subscription target whose subscription grant status is to be updated. */
  subscriptionTargetId: string;
  /** Exactly one member is set. */
  grantedEntity: GrantedEntity;
  /** The status to be updated as part of the UpdateSubscriptionGrantStatus action. */
  status: StatusUpdateSubscriptionGrantStatusOutput;
  /** The details of the asset for which the subscription grant is created. */
  assets?: SubscribedAsset[];
  /** The identifier of the subscription. */
  subscriptionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSubscriptionGrantStatusOutputSchema: Schema<UpdateSubscriptionGrantStatusOutput> =
  s.object<UpdateSubscriptionGrantStatusOutput>(
    {
      id: s.string(),
      createdBy: s.string(),
      updatedBy: s.optional(s.string()),
      domainId: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      environmentId: s.optional(s.string()),
      subscriptionTargetId: s.string(),
      grantedEntity: grantedEntitySchema,
      status: statusUpdateSubscriptionGrantStatusOutputSchema,
      assets: s.optional(s.array(s.lazy(() => subscribedAssetSchema))),
      subscriptionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
