import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type RedshiftStorageProperties = {
  /** The cluster name in the Amazon Redshift storage properties. */
  clusterName?: string;
  /** The workgroup name in the Amazon Redshift storage properties. */
  workgroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftStoragePropertiesSchema: Schema<RedshiftStorageProperties> =
  s.object<RedshiftStorageProperties>(
    {
      clusterName: s.optional(s.string()),
      workgroupName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
