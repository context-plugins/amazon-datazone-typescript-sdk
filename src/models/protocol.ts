import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol in the physical endpoints of a connection. */
export const Protocol = {
  Athena: "ATHENA",
  GlueInteractiveSession: "GLUE_INTERACTIVE_SESSION",
  Https: "HTTPS",
  Jdbc: "JDBC",
  Livy: "LIVY",
  Odbc: "ODBC",
  Prism: "PRISM",
} as const;
export type Protocol = (typeof Protocol)[keyof typeof Protocol] | (string & {});

export const protocolSchema: EnumSchema<Protocol> = s.enumOf<Protocol>(Protocol);
