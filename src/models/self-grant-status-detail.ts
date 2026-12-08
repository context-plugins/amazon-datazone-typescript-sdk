import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusSelfGrantStatusDetailSchema,
  type StatusSelfGrantStatusDetail,
} from "./status-self-grant-status-detail.js";

export type SelfGrantStatusDetail = {
  /** The name of the database used for the data source. */
  databaseName: string;
  /** The name of the schema used in the data source. */
  schemaName?: string;
  /** The self granting status of the data source. */
  status: StatusSelfGrantStatusDetail;
  /** The reason for why the operation failed. */
  failureCause?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selfGrantStatusDetailSchema: Schema<SelfGrantStatusDetail> = s.object<SelfGrantStatusDetail>(
  {
    databaseName: s.string(),
    schemaName: s.optional(s.string()),
    status: statusSelfGrantStatusDetailSchema,
    failureCause: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
