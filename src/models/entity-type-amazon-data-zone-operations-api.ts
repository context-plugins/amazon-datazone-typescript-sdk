import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EntityTypeAmazonDataZoneOperationsApi = {
  DomainUnit: "DOMAIN_UNIT",
} as const;
export type EntityTypeAmazonDataZoneOperationsApi =
  | (typeof EntityTypeAmazonDataZoneOperationsApi)[keyof typeof EntityTypeAmazonDataZoneOperationsApi]
  | (string & {});

export const entityTypeAmazonDataZoneOperationsApiSchema: EnumSchema<EntityTypeAmazonDataZoneOperationsApi> =
  s.enumOf<EntityTypeAmazonDataZoneOperationsApi>(EntityTypeAmazonDataZoneOperationsApi);
