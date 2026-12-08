import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountInfoSchema, type AccountInfo } from "./account-info.js";

export type ListAccountsInAccountPoolOutput = {
  /** The results of the ListAccountsInAccountPool operation. */
  items?: AccountInfo[];
  /**
   * When the number of accounts is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of accounts, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListAccountsInAccountPool to list the next set of accounts.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountsInAccountPoolOutputSchema: Schema<ListAccountsInAccountPoolOutput> =
  s.object<ListAccountsInAccountPoolOutput>(
    {
      items: s.optional(s.array(s.lazy(() => accountInfoSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
