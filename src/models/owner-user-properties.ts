import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OwnerUserProperties = {
  /** The ID of the owner user. */
  userIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerUserPropertiesSchema: Schema<OwnerUserProperties> = s.object<OwnerUserProperties>(
  {
    userIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
