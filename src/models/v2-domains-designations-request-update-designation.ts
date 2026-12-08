import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsDesignationsRequestUpdateDesignation = {
  /** The updated name of the designation. The name must be unique within the domain. */
  name?: string;
  /** The updated human-readable description of the designation and its intended use. */
  description?: string;
  /** The updated Cedar permit policy. Omit to keep the existing policy. */
  policy?: string;
  /**
   * Specifies whether deletion protection is enabled for this designation. Omit to keep the
   * existing value.
   */
  deletionProtection?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDesignationsRequestUpdateDesignationSchema: Schema<V2DomainsDesignationsRequestUpdateDesignation> =
  s.object<V2DomainsDesignationsRequestUpdateDesignation>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      policy: s.optional(s.string()),
      deletionProtection: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
