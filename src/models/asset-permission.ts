import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionsSchema, type Permissions } from "./permissions.js";

export type AssetPermission = {
  /** The asset ID as part of the asset permissions. */
  assetId: string;
  /** Exactly one member is set. */
  permissions: Permissions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPermissionSchema: Schema<AssetPermission> = s.object<AssetPermission>(
  {
    assetId: s.string(),
    permissions: permissionsSchema,
  },
  { additionalProperties: s.json() },
);
