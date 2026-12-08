import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantNvgvgbSchema, type StatusVariantNvgvgb } from "./status-variant-nvgvgb.js";

export type V2DomainsGlossariesRequestUpdateGlossary = {
  /** The name to be updated as part of the UpdateGlossary action. */
  name?: string;
  /** The description to be updated as part of the UpdateGlossary action. */
  description?: string;
  /** The status to be updated as part of the UpdateGlossary action. */
  status?: StatusVariantNvgvgb;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsGlossariesRequestUpdateGlossarySchema: Schema<V2DomainsGlossariesRequestUpdateGlossary> =
  s.object<V2DomainsGlossariesRequestUpdateGlossary>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantNvgvgbSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
