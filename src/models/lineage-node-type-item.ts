import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formEntryOutputSchema, type FormEntryOutput } from "./form-entry-output.js";

export type LineageNodeTypeItem = {
  /** The ID of the domain where the data lineage node type lives. */
  domainId: string;
  /** The name of the data lineage node type. */
  name?: string;
  /** The description of the data lineage node type. */
  description?: string;
  /** The timestamp at which the data lineage node type was created. */
  createdAt?: Date;
  /** The user who created the data lineage node type. */
  createdBy?: string;
  /** The timestamp at which the data lineage node type was updated. */
  updatedAt?: Date;
  /** The user who updated the data lineage node type. */
  updatedBy?: string;
  /** The revision of the data lineage node type. */
  revision: string;
  /** The forms output of the data lineage node type. */
  formsOutput: Record<string, FormEntryOutput>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageNodeTypeItemSchema: Schema<LineageNodeTypeItem> = s.object<LineageNodeTypeItem>(
  {
    domainId: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    revision: s.string(),
    formsOutput: s.record(
      s.string(),
      s.lazy(() => formEntryOutputSchema),
    ),
  },
  { additionalProperties: s.json() },
);
