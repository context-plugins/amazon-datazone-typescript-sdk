import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formEntryInputSchema, type FormEntryInput } from "./form-entry-input.js";

export type V2DomainsAssetTypesRequest = {
  /** The name of the custom asset type. */
  name: string;
  /** The descripton of the custom asset type. */
  description?: string;
  /** The metadata forms that are to be attached to the custom asset type. */
  formsInput: Record<string, FormEntryInput>;
  /** The identifier of the Amazon DataZone project that is to own the custom asset type. */
  owningProjectIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsAssetTypesRequestSchema: Schema<V2DomainsAssetTypesRequest> =
  s.object<V2DomainsAssetTypesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      formsInput: s.record(
        s.string(),
        s.lazy(() => formEntryInputSchema),
      ),
      owningProjectIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
