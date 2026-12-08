import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsDesignationsRequest = {
  /** The name of the designation. The name must be unique within the domain. */
  name: string;
  /** A human-readable description of the designation and its intended use. */
  description?: string;
  /**
   * The Cedar permit policy that defines the actions holders of this designation are allowed to
   * perform.
   */
  policy: string;
  /**
   * Specifies whether deletion protection is enabled for this designation. Defaults to true when
   * omitted. When enabled, DeleteDesignation is rejected until protection is disabled through
   * UpdateDesignation.
   */
  deletionProtection?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDesignationsRequestSchema: Schema<V2DomainsDesignationsRequest> =
  s.object<V2DomainsDesignationsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      policy: s.string(),
      deletionProtection: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
