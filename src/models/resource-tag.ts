import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type ResourceTag = {
  /** The key of the resource tag of the project. */
  key: string;
  /** The value of the resource tag of the project. */
  value: string;
  /** The source of the resource tag of the project. */
  source: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTagSchema: Schema<ResourceTag> = s.object<ResourceTag>(
  {
    key: s.string(),
    value: s.string(),
    source: sourceSchema,
  },
  { additionalProperties: s.json() },
);
