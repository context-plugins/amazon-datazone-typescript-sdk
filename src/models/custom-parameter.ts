import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomParameter = {
  /** The key name of the parameter. */
  keyName: string;
  /** The description of the parameter. */
  description?: string;
  /** The filed type of the parameter. */
  fieldType: string;
  /** The default value of the parameter. */
  defaultValue?: string;
  /** Specifies whether the parameter is editable. */
  isEditable?: boolean;
  /** Specifies whether the custom parameter is optional. */
  isOptional?: boolean;
  /** Specifies whether a parameter value can be updated after creation. */
  isUpdateSupported?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customParameterSchema: Schema<CustomParameter> = s.object<CustomParameter>(
  {
    keyName: s.string(),
    description: s.optional(s.string()),
    fieldType: s.string(),
    defaultValue: s.optional(s.string()),
    isEditable: s.optional(s.boolean()),
    isOptional: s.optional(s.boolean()),
    isUpdateSupported: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
