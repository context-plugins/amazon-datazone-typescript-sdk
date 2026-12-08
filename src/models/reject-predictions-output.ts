import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectPredictionsOutput = {
  /** The ID of the Amazon DataZone domain. */
  domainId: string;
  /** The ID of the asset. */
  assetId: string;
  /** The revision that is to be made to the asset. */
  assetRevision: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectPredictionsOutputSchema: Schema<RejectPredictionsOutput> =
  s.object<RejectPredictionsOutput>(
    {
      domainId: s.string(),
      assetId: s.string(),
      assetRevision: s.string(),
    },
    { additionalProperties: s.json() },
  );
