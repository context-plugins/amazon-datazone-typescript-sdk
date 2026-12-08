import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ScopeListConnections = {
  Domain: "DOMAIN",
  Project: "PROJECT",
} as const;
export type ScopeListConnections =
  | (typeof ScopeListConnections)[keyof typeof ScopeListConnections]
  | (string & {});

export const scopeListConnectionsSchema: EnumSchema<ScopeListConnections> =
  s.enumOf<ScopeListConnections>(ScopeListConnections);
