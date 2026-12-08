import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscribedGroupSchema, type SubscribedGroup } from "./subscribed-group.js";
import { subscribedIamPrincipalSchema, type SubscribedIamPrincipal } from "./subscribed-iam-principal.js";
import { subscribedProjectSchema, type SubscribedProject } from "./subscribed-project.js";
import { subscribedUserSchema, type SubscribedUser } from "./subscribed-user.js";

/** Exactly one member is set. */
export type SubscribedPrincipal = {
  project?: SubscribedProject;
  user?: SubscribedUser;
  group?: SubscribedGroup;
  iam?: SubscribedIamPrincipal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedPrincipalSchema: Schema<SubscribedPrincipal> = s.object<SubscribedPrincipal>(
  {
    project: s.optional(s.lazy(() => subscribedProjectSchema)),
    user: s.optional(s.lazy(() => subscribedUserSchema)),
    group: s.optional(s.lazy(() => subscribedGroupSchema)),
    iam: s.optional(s.lazy(() => subscribedIamPrincipalSchema)),
  },
  { additionalProperties: s.json() },
);
