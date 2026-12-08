import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamPropertiesOutput = {
  /** The environment ID of the connection. */
  environmentId?: string;
  /** Specifies whether Amazon Web Services Glue lineage sync is enabled for a connection. */
  glueLineageSyncEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamPropertiesOutputSchema: Schema<IamPropertiesOutput> = s.object<IamPropertiesOutput>(
  {
    environmentId: s.optional(s.string()),
    glueLineageSyncEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
