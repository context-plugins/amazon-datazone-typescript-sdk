import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OwnerGroupProperties = {
  /** The ID of the domain unit owners group. */
  groupIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerGroupPropertiesSchema: Schema<OwnerGroupProperties> = s.object<OwnerGroupProperties>(
  {
    groupIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
