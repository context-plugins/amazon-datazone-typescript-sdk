import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GitPropertiesPatch = {
  /** The ARN of the CodeConnections connection used to connect to the Git repository. */
  codeConnectionArn?: string;
  /** The default branch of the Git repository. */
  defaultBranch?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitPropertiesPatchSchema: Schema<GitPropertiesPatch> = s.object<GitPropertiesPatch>(
  {
    codeConnectionArn: s.optional(s.string()),
    defaultBranch: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
