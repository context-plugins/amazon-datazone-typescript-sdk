import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GitMetadata = {
  /** The identifier of the Git connection. */
  connectionId: string;
  /** The name of the Git repository. */
  repository: string;
  /** The name of the Git branch. */
  branch: string;
  /** The commit hash in the Git repository. */
  commitHash: string;
  /** The name of the file in the Git repository. */
  fileName?: string;
  /** The timestamp of when the commit was made. */
  committedAt?: string;
  /** The commit message associated with the Git commit. */
  commitMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitMetadataSchema: Schema<GitMetadata> = s.object<GitMetadata>(
  {
    connectionId: s.string(),
    repository: s.string(),
    branch: s.string(),
    commitHash: s.string(),
    fileName: s.optional(s.string()),
    committedAt: s.optional(s.string()),
    commitMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
