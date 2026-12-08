import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantedEntitySchema, type GrantedEntity } from "./granted-entity.js";
import {
  statusAmazonDataZoneSubscriptionGrantsApiSchema,
  type StatusAmazonDataZoneSubscriptionGrantsApi,
} from "./status-amazon-data-zone-subscription-grants-api.js";
import { subscribedAssetSchema, type SubscribedAsset } from "./subscribed-asset.js";

export type SubscriptionGrantSummary = {
  /** The identifier of the subscription grant. */
  id: string;
  /** The datazone user who created the subscription grant. */
  createdBy: string;
  /** The Amazon DataZone user who updated the subscription grant. */
  updatedBy?: string;
  /** The identifier of the Amazon DataZone domain in which a subscription grant exists. */
  domainId: string;
  /** The timestamp of when a subscription grant was created. */
  createdAt: Date;
  /** The timestamp of when the subscription grant was updated. */
  updatedAt: Date;
  /** The environment ID of the subscription grant. */
  environmentId?: string;
  /** The identifier of the target of the subscription grant. */
  subscriptionTargetId: string;
  /** Exactly one member is set. */
  grantedEntity: GrantedEntity;
  /** The status of the subscription grant. */
  status: StatusAmazonDataZoneSubscriptionGrantsApi;
  /** The assets included in the subscription grant. */
  assets?: SubscribedAsset[];
  /** The ID of the subscription. */
  subscriptionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionGrantSummarySchema: Schema<SubscriptionGrantSummary> =
  s.object<SubscriptionGrantSummary>(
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
