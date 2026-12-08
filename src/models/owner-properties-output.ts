import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ownerGroupPropertiesOutputSchema,
  type OwnerGroupPropertiesOutput,
} from "./owner-group-properties-output.js";
import {
  ownerUserPropertiesOutputSchema,
  type OwnerUserPropertiesOutput,
} from "./owner-user-properties-output.js";

/** Exactly one member is set. */
export type OwnerPropertiesOutput = {
  user?: OwnerUserPropertiesOutput;
  group?: OwnerGroupPropertiesOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerPropertiesOutputSchema: Schema<OwnerPropertiesOutput> = s.object<OwnerPropertiesOutput>(
  {
    user: s.optional(s.lazy(() => ownerUserPropertiesOutputSchema)),
    group: s.optional(s.lazy(() => ownerGroupPropertiesOutputSchema)),
  },
  { additionalProperties: s.json() },
);
