import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceTagParameter = {
  /** The key of the resource tag parameter of the project profile. */
  key: string;
  /** The value of the resource tag parameter key of the project profile. */
  value: string;
  /**
   * Specifies whether the value of the resource tag parameter of the project profile is editable at
   * the project level.
   */
  isValueEditable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTagParameterSchema: Schema<ResourceTagParameter> = s.object<ResourceTagParameter>(
  {
    key: s.string(),
    value: s.string(),
    isValueEditable: s.boolean(),
  },
  { additionalProperties: s.json() },
);
