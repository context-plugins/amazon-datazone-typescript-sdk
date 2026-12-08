import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { selfGrantStatusDetailSchema, type SelfGrantStatusDetail } from "./self-grant-status-detail.js";

export type RedshiftSelfGrantStatusOutput = {
  /** The details for the self granting status for an Amazon Redshift data source. */
  selfGrantStatusDetails: SelfGrantStatusDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftSelfGrantStatusOutputSchema: Schema<RedshiftSelfGrantStatusOutput> =
  s.object<RedshiftSelfGrantStatusOutput>(
    {
      selfGrantStatusDetails: s.array(s.lazy(() => selfGrantStatusDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
