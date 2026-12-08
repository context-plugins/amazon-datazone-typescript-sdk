import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDataZoneListingsApiSchema,
  type StatusAmazonDataZoneListingsApi,
} from "./status-amazon-data-zone-listings-api.js";

export type CreateListingChangeSetOutput = {
  /** The ID of the listing (a record of an asset at a given time). */
  listingId: string;
  /** The revision of a listing. */
  listingRevision: string;
  /** Specifies the status of the listing. */
  status: StatusAmazonDataZoneListingsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createListingChangeSetOutputSchema: Schema<CreateListingChangeSetOutput> =
  s.object<CreateListingChangeSetOutput>(
    {
      listingId: s.string(),
      listingRevision: s.string(),
      status: statusAmazonDataZoneListingsApiSchema,
    },
    { additionalProperties: s.json() },
  );
