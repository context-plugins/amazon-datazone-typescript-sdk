import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantedEntitySchema, type GrantedEntity } from "./granted-entity.js";
import {
  statusDeleteSubscriptionGrantOutputSchema,
  type StatusDeleteSubscriptionGrantOutput,
} from "./status-delete-subscription-grant-output.js";
import { subscribedAssetSchema, type SubscribedAsset } from "./subscribed-asset.js";

export type DeleteSubscriptionGrantOutput = {
  /** The ID of the subscription grant that is deleted. */
  id: string;
  /** The Amazon DataZone user who created the subscription grant that is deleted. */
  createdBy: string;
  /** The Amazon DataZone user who updated the subscription grant that is deleted. */
  updatedBy?: string;
  /** The ID of the Amazon DataZone domain in which the subscription grant is deleted. */
  domainId: string;
  /** The timestamp of when the subscription grant that is deleted was created. */
  createdAt: Date;
  /** The timestamp of when the subscription grant that is deleted was updated. */
  updatedAt: Date;
  /** The ID of the environment in which the subscription grant is deleted. */
  environmentId?: string;
  /** The ID of the subscription target associated with the subscription grant that is deleted. */
  subscriptionTargetId: string;
  /** Exactly one member is set. */
  grantedEntity: GrantedEntity;
  /** The status of the subscription grant that is deleted. */
  status: StatusDeleteSubscriptionGrantOutput;
  /** The assets for which the subsctiption grant that is deleted gave access. */
  assets?: SubscribedAsset[];
  /** The identifier of the subsctiption whose subscription grant is to be deleted. */
  subscriptionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSubscriptionGrantOutputSchema: Schema<DeleteSubscriptionGrantOutput> =
  s.object<DeleteSubscriptionGrantOutput>(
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
      status: statusDeleteSubscriptionGrantOutputSchema,
      assets: s.optional(s.array(s.lazy(() => subscribedAssetSchema))),
      subscriptionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
