import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  glossaryTermEnforcementDetailSchema,
  type GlossaryTermEnforcementDetail,
} from "./glossary-term-enforcement-detail.js";
import {
  metadataFormEnforcementDetailSchema,
  type MetadataFormEnforcementDetail,
} from "./metadata-form-enforcement-detail.js";

/** Exactly one member is set. */
export type RuleDetail = {
  metadataFormEnforcementDetail?: MetadataFormEnforcementDetail;
  glossaryTermEnforcementDetail?: GlossaryTermEnforcementDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleDetailSchema: Schema<RuleDetail> = s.object<RuleDetail>(
  {
    metadataFormEnforcementDetail: s.optional(s.lazy(() => metadataFormEnforcementDetailSchema)),
    glossaryTermEnforcementDetail: s.optional(s.lazy(() => glossaryTermEnforcementDetailSchema)),
  },
  { additionalProperties: s.json() },
);
