import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftClusterStorage = {
  /** The name of an Amazon Redshift cluster. */
  clusterName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftClusterStorageSchema: Schema<RedshiftClusterStorage> = s.object<RedshiftClusterStorage>(
  {
    clusterName: s.string(),
  },
  { additionalProperties: s.json() },
);
