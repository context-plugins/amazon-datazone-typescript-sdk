import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GitPropertiesInput = {
  /** The ARN of the CodeConnections connection used to connect to the Git repository. */
  codeConnectionArn: string;
  /**
   * The ID of the Git repository. This is the owner and repository name, for example,
   * owner/repo-name.
   */
  repositoryId: string;
  /** The default branch of the Git repository. */
  defaultBranch: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitPropertiesInputSchema: Schema<GitPropertiesInput> = s.object<GitPropertiesInput>(
  {
    codeConnectionArn: s.string(),
    repositoryId: s.string(),
    defaultBranch: s.string(),
  },
  { additionalProperties: s.json() },
);
