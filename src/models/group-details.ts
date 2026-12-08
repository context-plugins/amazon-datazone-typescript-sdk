import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupDetails = {
  /** The identifier of the group in Amazon DataZone. */
  groupId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupDetailsSchema: Schema<GroupDetails> = s.object<GroupDetails>(
  {
    groupId: s.string(),
  },
  { additionalProperties: s.json() },
);
