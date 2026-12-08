import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataProductRevision = {
  /** The ID of the domain where the data product revision lives. */
  domainId?: string;
  /** The ID of the data product revision. */
  id?: string;
  /** The data product revision. */
  revision?: string;
  /** The timestamp at which the data product revision was created. */
  createdAt?: Date;
  /** The user who created the data product revision. */
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProductRevisionSchema: Schema<DataProductRevision> = s.object<DataProductRevision>(
  {
    domainId: s.optional(s.string()),
    id: s.optional(s.string()),
    revision: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
