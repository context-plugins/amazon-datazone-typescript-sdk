import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  glueSelfGrantStatusOutputSchema,
  type GlueSelfGrantStatusOutput,
} from "./glue-self-grant-status-output.js";
import {
  redshiftSelfGrantStatusOutputSchema,
  type RedshiftSelfGrantStatusOutput,
} from "./redshift-self-grant-status-output.js";

/** Exactly one member is set. */
export type SelfGrantStatusOutput = {
  glueSelfGrantStatus?: GlueSelfGrantStatusOutput;
  redshiftSelfGrantStatus?: RedshiftSelfGrantStatusOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selfGrantStatusOutputSchema: Schema<SelfGrantStatusOutput> = s.object<SelfGrantStatusOutput>(
  {
    glueSelfGrantStatus: s.optional(s.lazy(() => glueSelfGrantStatusOutputSchema)),
    redshiftSelfGrantStatus: s.optional(s.lazy(() => redshiftSelfGrantStatusOutputSchema)),
  },
  { additionalProperties: s.json() },
);
