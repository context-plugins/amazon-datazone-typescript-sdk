import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsernamePassword = {
  /** The password of a connection. */
  password: string;
  /** The username of a connection. */
  username: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usernamePasswordSchema: Schema<UsernamePassword> = s.object<UsernamePassword>(
  {
    password: s.string(),
    username: s.string(),
  },
  { additionalProperties: s.json() },
);
