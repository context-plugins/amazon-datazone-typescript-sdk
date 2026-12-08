import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { redshiftClusterStorageSchema, type RedshiftClusterStorage } from "./redshift-cluster-storage.js";
import {
  redshiftServerlessStorageSchema,
  type RedshiftServerlessStorage,
} from "./redshift-serverless-storage.js";

/** Exactly one member is set. */
export type RedshiftStorage = {
  redshiftClusterSource?: RedshiftClusterStorage;
  redshiftServerlessSource?: RedshiftServerlessStorage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftStorageSchema: Schema<RedshiftStorage> = s.object<RedshiftStorage>(
  {
    redshiftClusterSource: s.optional(s.lazy(() => redshiftClusterStorageSchema)),
    redshiftServerlessSource: s.optional(s.lazy(() => redshiftServerlessStorageSchema)),
  },
  { additionalProperties: s.json() },
);
