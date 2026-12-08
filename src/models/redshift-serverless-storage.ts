import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftServerlessStorage = {
  /** The name of the Amazon Redshift Serverless workgroup. */
  workgroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftServerlessStorageSchema: Schema<RedshiftServerlessStorage> =
  s.object<RedshiftServerlessStorage>(
    {
      workgroupName: s.string(),
    },
    { additionalProperties: s.json() },
  );
