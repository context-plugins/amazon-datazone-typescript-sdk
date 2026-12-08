import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantKcqnwjSchema, type StatusVariantKcqnwj } from "./status-variant-kcqnwj.js";

export type V2DomainsGroupProfilesRequestUpdateGroupProfile = {
  /** The status of the group profile that is updated. */
  status: StatusVariantKcqnwj;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsGroupProfilesRequestUpdateGroupProfileSchema: Schema<V2DomainsGroupProfilesRequestUpdateGroupProfile> =
  s.object<V2DomainsGroupProfilesRequestUpdateGroupProfile>(
    {
      status: statusVariantKcqnwjSchema,
    },
    { additionalProperties: s.json() },
  );
