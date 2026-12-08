import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostLineageEventOutput = {
  /** The ID of the lineage event. */
  id?: string;
  /** The ID of the domain. */
  domainId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postLineageEventOutputSchema: Schema<PostLineageEventOutput> = s.object<PostLineageEventOutput>(
  {
    id: s.optional(s.string()),
    domainId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
