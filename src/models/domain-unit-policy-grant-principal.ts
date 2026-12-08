import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainUnitGrantFilterSchema, type DomainUnitGrantFilter } from "./domain-unit-grant-filter.js";

export type DomainUnitPolicyGrantPrincipal = {
  /** Specifes the designation of the domain unit users. @default "OWNER" */
  domainUnitDesignation?: "OWNER";
  /** The ID of the domain unit. */
  domainUnitIdentifier?: string;
  /** Exactly one member is set. */
  domainUnitGrantFilter?: DomainUnitGrantFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainUnitPolicyGrantPrincipalSchema: Schema<DomainUnitPolicyGrantPrincipal> =
  s.object<DomainUnitPolicyGrantPrincipal>(
    {
      domainUnitDesignation: s.defaulted(s.literal("OWNER"), "OWNER"),
      domainUnitIdentifier: s.optional(s.string()),
      domainUnitGrantFilter: s.optional(s.lazy(() => domainUnitGrantFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
