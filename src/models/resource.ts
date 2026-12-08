import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Resource = {
  /** The provider of a provisioned resource of this Amazon DataZone environment. */
  provider?: string;
  /** The name of a provisioned resource of this Amazon DataZone environment. */
  name?: string;
  /** The value of a provisioned resource of this Amazon DataZone environment. */
  value: string;
  /** The type of a provisioned resource of this Amazon DataZone environment. */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    provider: s.optional(s.string()),
    name: s.optional(s.string()),
    value: s.string(),
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
