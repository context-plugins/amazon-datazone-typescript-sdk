import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageConfigSchema, type PackageConfig } from "./package-config.js";

export type EnvironmentConfig = {
  /** The image version for the notebook run environment. */
  imageVersion?: string;
  packageConfig?: PackageConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentConfigSchema: Schema<EnvironmentConfig> = s.object<EnvironmentConfig>(
  {
    imageVersion: s.optional(s.string()),
    packageConfig: s.optional(s.lazy(() => packageConfigSchema)),
  },
  { additionalProperties: s.json() },
);
