import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGitPropertiesOutputSchema,
  type StatusGitPropertiesOutput,
} from "./status-git-properties-output.js";

export type GitPropertiesOutput = {
  /** The ARN of the CodeConnections connection used to connect to the Git repository. */
  codeConnectionArn: string;
  /**
   * The ID of the Git repository. This is the owner and repository name, for example,
   * owner/repo-name.
   */
  repositoryId: string;
  /** The default branch of the Git repository. */
  defaultBranch: string;
  /** The status of the Git connection. */
  status?: StatusGitPropertiesOutput;
  /**
   * The error message that describes why the Git connection failed. This member is populated when
   * the connection status is CREATE_FAILED or UPDATE_FAILED.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitPropertiesOutputSchema: Schema<GitPropertiesOutput> = s.object<GitPropertiesOutput>(
  {
    codeConnectionArn: s.string(),
    repositoryId: s.string(),
    defaultBranch: s.string(),
    status: s.optional(s.lazy(() => statusGitPropertiesOutputSchema)),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
