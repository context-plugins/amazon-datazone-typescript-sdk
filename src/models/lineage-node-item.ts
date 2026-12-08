import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";

export type LineageNodeItem = {
  /** The ID of the domain of the data lineage node. */
  domainId: string;
  /** The name of the data lineage node. */
  name?: string;
  /** The description of the data lineage node. */
  description?: string;
  /** The timestamp at which the data lineage node was created. */
  createdAt?: Date;
  /** The user who created the data lineage node. */
  createdBy?: string;
  /** The timestamp at which the data lineage node was updated. */
  updatedAt?: Date;
  /** The user who updated the data lineage node. */
  updatedBy?: string;
  /** The ID of the data lineage node. */
  id: string;
  /** The name of the type of the data lineage node. */
  typeName: string;
  /** The type of the revision of the data lineage node. */
  typeRevision?: string;
  /** The alternate ID of the data lineage node. */
  sourceIdentifier?: string;
  /** The event timestamp of the data lineage node. */
  eventTimestamp?: string;
  /** The forms included in the additional attributes of a data lineage node. */
  formsOutput?: FormOutput[];
  /** The IDs of the upstream data lineage nodes. */
  upstreamLineageNodeIds?: string[];
  /** The IDs of the downstream data lineage nodes. */
  downstreamLineageNodeIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageNodeItemSchema: Schema<LineageNodeItem> = s.object<LineageNodeItem>(
  {
    domainId: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    id: s.string(),
    typeName: s.string(),
    typeRevision: s.optional(s.string()),
    sourceIdentifier: s.optional(s.string()),
    eventTimestamp: s.optional(s.string()),
    formsOutput: s.optional(s.array(s.lazy(() => formOutputSchema))),
    upstreamLineageNodeIds: s.optional(s.array(s.string())),
    downstreamLineageNodeIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
