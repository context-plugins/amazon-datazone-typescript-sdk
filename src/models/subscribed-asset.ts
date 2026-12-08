import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetScopeSchema, type AssetScope } from "./asset-scope.js";
import { failureCauseSchema, type FailureCause } from "./failure-cause.js";
import { permissionsSchema, type Permissions } from "./permissions.js";
import { statusSubscribedAssetSchema, type StatusSubscribedAsset } from "./status-subscribed-asset.js";

export type SubscribedAsset = {
  /** The identifier of the asset for which the subscription grant is created. */
  assetId: string;
  /** The revision of the asset for which the subscription grant is created. */
  assetRevision: string;
  /** The status of the asset for which the subscription grant is created. */
  status: StatusSubscribedAsset;
  /** The target name of the asset for which the subscription grant is created. */
  targetName?: string;
  failureCause?: FailureCause;
  /** The timestamp of when the subscription grant to the asset is created. */
  grantedTimestamp?: string;
  /**
   * The failure timestamp included in the details of the asset for which the subscription grant is
   * created.
   */
  failureTimestamp?: string;
  assetScope?: AssetScope;
  /** Exactly one member is set. */
  permissions?: Permissions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedAssetSchema: Schema<SubscribedAsset> = s.object<SubscribedAsset>(
  {
    assetId: s.string(),
    assetRevision: s.string(),
    status: statusSubscribedAssetSchema,
    targetName: s.optional(s.string()),
    failureCause: s.optional(s.lazy(() => failureCauseSchema)),
    grantedTimestamp: s.optional(s.string()),
    failureTimestamp: s.optional(s.string()),
    assetScope: s.optional(s.lazy(() => assetScopeSchema)),
    permissions: s.optional(s.lazy(() => permissionsSchema)),
  },
  { additionalProperties: s.json() },
);
