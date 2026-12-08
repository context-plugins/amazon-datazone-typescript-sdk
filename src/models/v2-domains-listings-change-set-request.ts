import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { entityTypeSchema, type EntityType } from "./entity-type.js";

export type V2DomainsListingsChangeSetRequest = {
  /** The ID of the asset. */
  entityIdentifier: string;
  /** The type of an entity. */
  entityType: EntityType;
  /** The revision of an asset. */
  entityRevision?: string;
  /** Specifies whether to publish or unpublish a listing. */
  action: Action;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsListingsChangeSetRequestSchema: Schema<V2DomainsListingsChangeSetRequest> =
  s.object<V2DomainsListingsChangeSetRequest>(
    {
      entityIdentifier: s.string(),
      entityType: entityTypeSchema,
      entityRevision: s.optional(s.string()),
      action: actionSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
