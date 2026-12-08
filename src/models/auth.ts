import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The authentication type of a configurable action of a Amazon DataZone environment. */
export const Auth = {
  Iam: "IAM",
  Https: "HTTPS",
} as const;
export type Auth = (typeof Auth)[keyof typeof Auth] | (string & {});

export const authSchema: EnumSchema<Auth> = s.enumOf<Auth>(Auth);
