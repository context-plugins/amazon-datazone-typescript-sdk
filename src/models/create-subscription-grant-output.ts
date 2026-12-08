import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantedEntitySchema, type GrantedEntity } from "./granted-entity.js";
import {
  statusAmazonDataZoneSubscriptionGrantsApiSchema,
  type StatusAmazonDataZoneSubscriptionGrantsApi,
} from "./status-amazon-data-zone-subscription-grants-api.js";
import { subscribedAssetSchema, type SubscribedAsset } from "./subscribed-asset.js";

export type CreateSubscriptionGrantOutput = {
  /** The ID of the subscription grant. */
  id: string;
  /** The Amazon DataZone user who created the subscription grant. */
  createdBy: string;
  /** The Amazon DataZone user who updated the subscription grant. */
  updatedBy?: string;
  /** The ID of the Amazon DataZone domain in which the subscription grant is created. */
  domainId: string;
  /** A timestamp of when the subscription grant is created. */
  createdAt: Date;
  /** A timestamp of when the subscription grant was updated. */
  updatedAt: Date;
  /** The environment ID for which subscription grant is created. */
  environmentId?: string;
  /** The ID of the subscription target for which the subscription grant is created. */
  subscriptionTargetId: string;
  /** Exactly one member is set. */
  grantedEntity: GrantedEntity;
  /** The status of the subscription grant. */
  status: StatusAmazonDataZoneSubscriptionGrantsApi;
  /** The assets for which the subscription grant is created. */
  assets?: SubscribedAsset[];
  /** The identifier of the subscription grant. */
  subscriptionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSubscriptionGrantOutputSchema: Schema<CreateSubscriptionGrantOutput> =
  s.object<CreateSubscriptionGrantOutput>(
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
      status: statusAmazonDataZoneSubscriptionGrantsApiSchema,
      assets: s.optional(s.array(s.lazy(() => subscribedAssetSchema))),
      subscriptionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
