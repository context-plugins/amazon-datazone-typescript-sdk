import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountInfoSchema, type AccountInfo } from "./account-info.js";
import {
  customAccountPoolHandlerSchema,
  type CustomAccountPoolHandler,
} from "./custom-account-pool-handler.js";

/** Exactly one member is set. */
export type AccountSource = {
  /** The static list of accounts within an account pool. */
  accounts?: AccountInfo[];
  customAccountPoolHandler?: CustomAccountPoolHandler;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSourceSchema: Schema<AccountSource> = s.object<AccountSource>(
  {
    accounts: s.optional(s.array(s.lazy(() => accountInfoSchema))),
    customAccountPoolHandler: s.optional(s.lazy(() => customAccountPoolHandlerSchema)),
  },
  { additionalProperties: s.json() },
);
