import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceConfiguration = {
  /** The identifier of the resource configuration. */
  identifier: string;
  /** The name of the resource configuration. */
  name: string;
  /** The description of the resource configuration. */
  description?: string;
  /** The Amazon Web Services Region of the resource configuration. */
  region: string;
  /** The parameters of the resource configuration. */
  parameters: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceConfigurationSchema: Schema<ResourceConfiguration> = s.object<ResourceConfiguration>(
  {
    identifier: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    region: s.string(),
    parameters: s.record(s.string(), s.string()),
  },
  { additionalProperties: s.json() },
);
