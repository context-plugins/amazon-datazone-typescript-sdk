import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetTargetNameMapSchema, type AssetTargetNameMap } from "./asset-target-name-map.js";
import { grantedEntityInputSchema, type GrantedEntityInput } from "./granted-entity-input.js";

export type V2DomainsSubscriptionGrantsRequest = {
  /** The ID of the environment in which the subscription grant is created. */
  environmentIdentifier: string;
  /** The ID of the subscription target for which the subscription grant is created. */
  subscriptionTargetIdentifier?: string;
  /** Exactly one member is set. */
  grantedEntity: GrantedEntityInput;
  /** The names of the assets for which the subscription grant is created. */
  assetTargetNames?: AssetTargetNameMap[];
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsSubscriptionGrantsRequestSchema: Schema<V2DomainsSubscriptionGrantsRequest> =
  s.object<V2DomainsSubscriptionGrantsRequest>(
    {
      environmentIdentifier: s.string(),
      subscriptionTargetIdentifier: s.optional(s.string()),
      grantedEntity: grantedEntityInputSchema,
      assetTargetNames: s.optional(s.array(s.lazy(() => assetTargetNameMapSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
