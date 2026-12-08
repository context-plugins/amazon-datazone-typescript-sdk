import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { selfGrantStatusDetailSchema, type SelfGrantStatusDetail } from "./self-grant-status-detail.js";

export type GlueSelfGrantStatusOutput = {
  /** The details for the self granting status for a Glue data source. */
  selfGrantStatusDetails: SelfGrantStatusDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glueSelfGrantStatusOutputSchema: Schema<GlueSelfGrantStatusOutput> =
  s.object<GlueSelfGrantStatusOutput>(
    {
      selfGrantStatusDetails: s.array(s.lazy(() => selfGrantStatusDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
