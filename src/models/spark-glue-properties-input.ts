import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sparkGlueArgsSchema, type SparkGlueArgs } from "./spark-glue-args.js";

export type SparkGluePropertiesInput = {
  additionalArgs?: SparkGlueArgs;
  /**
   * The Amazon Web Services Glue connection name in the Spark Amazon Web Services Glue properties.
   * Specify either glueConnectionName or glueConnectionNames, but not both.
   */
  glueConnectionName?: string;
  /**
   * The Amazon Web Services Glue connection names in the Spark Amazon Web Services Glue properties.
   * Specify either glueConnectionName or glueConnectionNames, but not both.
   */
  glueConnectionNames?: string[];
  /** The Amazon Web Services Glue version in the Spark Amazon Web Services Glue properties. */
  glueVersion?: string;
  /** The idle timeout in the Spark Amazon Web Services Glue properties. */
  idleTimeout?: number;
  /** The Java virtual env in the Spark Amazon Web Services Glue properties. */
  javaVirtualEnv?: string;
  /** The number of workers in the Spark Amazon Web Services Glue properties. */
  numberOfWorkers?: number;
  /** The Python virtual env in the Spark Amazon Web Services Glue properties. */
  pythonVirtualEnv?: string;
  /** The worker type in the Spark Amazon Web Services Glue properties. */
  workerType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sparkGluePropertiesInputSchema: Schema<SparkGluePropertiesInput> =
  s.object<SparkGluePropertiesInput>(
    {
      additionalArgs: s.optional(s.lazy(() => sparkGlueArgsSchema)),
      glueConnectionName: s.optional(s.string()),
      glueConnectionNames: s.optional(s.array(s.string())),
      glueVersion: s.optional(s.string()),
      idleTimeout: s.optional(s.int()),
      javaVirtualEnv: s.optional(s.string()),
      numberOfWorkers: s.optional(s.int()),
      pythonVirtualEnv: s.optional(s.string()),
      workerType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
