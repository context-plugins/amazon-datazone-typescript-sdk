import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PackageConfig = {
  /**
   * The package manager for the notebook run environment. The default value is UV.
   *
   * @default "UV"
   */
  packageManager?: "UV";
  /**
   * The package specification content for the notebook run environment. The maximum length is 10240
   * characters.
   */
  packageSpecification?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageConfigSchema: Schema<PackageConfig> = s.object<PackageConfig>(
  {
    packageManager: s.defaulted(s.literal("UV"), "UV"),
    packageSpecification: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
