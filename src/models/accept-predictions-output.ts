import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptPredictionsOutput = {
  /** The identifier of the Amazon DataZone domain. */
  domainId: string;
  /** The ID of the asset. */
  assetId: string;
  /** The revision that is to be made to the asset. */
  revision: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptPredictionsOutputSchema: Schema<AcceptPredictionsOutput> =
  s.object<AcceptPredictionsOutput>(
    {
      domainId: s.string(),
      assetId: s.string(),
      revision: s.string(),
    },
    { additionalProperties: s.json() },
  );
