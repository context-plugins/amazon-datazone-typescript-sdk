import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the resource mentioned in a notification. */
export const Role = {
  ProjectOwner: "PROJECT_OWNER",
  ProjectContributor: "PROJECT_CONTRIBUTOR",
  ProjectViewer: "PROJECT_VIEWER",
  DomainOwner: "DOMAIN_OWNER",
  ProjectSubscriber: "PROJECT_SUBSCRIBER",
} as const;
export type Role = (typeof Role)[keyof typeof Role] | (string & {});

export const roleSchema: EnumSchema<Role> = s.enumOf<Role>(Role);
