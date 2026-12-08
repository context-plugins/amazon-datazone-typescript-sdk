import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ownerPropertiesOutputSchema, type OwnerPropertiesOutput } from "./owner-properties-output.js";

export type ListEntityOwnersOutput = {
  /** The owners of the entity. */
  owners: OwnerPropertiesOutput[];
  /**
   * When the number of entities is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of entities, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListEntityOwners to list the next set of entities.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEntityOwnersOutputSchema: Schema<ListEntityOwnersOutput> = s.object<ListEntityOwnersOutput>(
  {
    owners: s.array(s.lazy(() => ownerPropertiesOutputSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
