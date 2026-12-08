import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonDataZoneDomainsApiSchema,
  type TypeAmazonDataZoneDomainsApi,
} from "./type-amazon-data-zone-domains-api.js";
import { userAssignmentSchema, type UserAssignment } from "./user-assignment.js";

export type SingleSignOn = {
  /** The type of single sign-on in Amazon DataZone. */
  type?: TypeAmazonDataZoneDomainsApi;
  /** The single sign-on user assignment in Amazon DataZone. */
  userAssignment?: UserAssignment;
  /** The ARN of the IDC instance. */
  idcInstanceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const singleSignOnSchema: Schema<SingleSignOn> = s.object<SingleSignOn>(
  {
    type: s.optional(s.lazy(() => typeAmazonDataZoneDomainsApiSchema)),
    userAssignment: s.optional(s.lazy(() => userAssignmentSchema)),
    idcInstanceArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
