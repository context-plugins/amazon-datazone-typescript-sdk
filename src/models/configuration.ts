import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Configuration = {
  /** The classification of the connection configuration. */
  classification?: string;
  /** The properties of the connection configuration. */
  properties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationSchema: Schema<Configuration> = s.object<Configuration>(
  {
    classification: s.optional(s.string()),
    properties: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
