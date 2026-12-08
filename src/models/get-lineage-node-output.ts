import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import { lineageNodeReferenceSchema, type LineageNodeReference } from "./lineage-node-reference.js";

export type GetLineageNodeOutput = {
  /** The ID of the domain where you're getting the data lineage node. */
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
  /** The name of the type of the specified data lineage node. */
  typeName: string;
  /** The revision type of the specified data lineage node. */
  typeRevision?: string;
  /** The source identifier of the data lineage node. */
  sourceIdentifier?: string;
  /** The timestamp of the event described in the data lineage node. */
  eventTimestamp?: string;
  /** The metadata of the specified data lineage node. */
  formsOutput?: FormOutput[];
  /** The upstream nodes of the specified data lineage node. */
  upstreamNodes?: LineageNodeReference[];
  /** The downsteam nodes of the specified data lineage node. */
  downstreamNodes?: LineageNodeReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLineageNodeOutputSchema: Schema<GetLineageNodeOutput> = s.object<GetLineageNodeOutput>(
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
    upstreamNodes: s.optional(s.array(s.lazy(() => lineageNodeReferenceSchema))),
    downstreamNodes: s.optional(s.array(s.lazy(() => lineageNodeReferenceSchema))),
  },
  { additionalProperties: s.json() },
);
