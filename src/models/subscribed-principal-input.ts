import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscribedGroupInputSchema, type SubscribedGroupInput } from "./subscribed-group-input.js";
import {
  subscribedIamPrincipalInputSchema,
  type SubscribedIamPrincipalInput,
} from "./subscribed-iam-principal-input.js";
import { subscribedProjectInputSchema, type SubscribedProjectInput } from "./subscribed-project-input.js";
import { subscribedUserInputSchema, type SubscribedUserInput } from "./subscribed-user-input.js";

/** Exactly one member is set. */
export type SubscribedPrincipalInput = {
  project?: SubscribedProjectInput;
  user?: SubscribedUserInput;
  group?: SubscribedGroupInput;
  iam?: SubscribedIamPrincipalInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedPrincipalInputSchema: Schema<SubscribedPrincipalInput> =
  s.object<SubscribedPrincipalInput>(
    {
      project: s.optional(s.lazy(() => subscribedProjectInputSchema)),
      user: s.optional(s.lazy(() => subscribedUserInputSchema)),
      group: s.optional(s.lazy(() => subscribedGroupInputSchema)),
      iam: s.optional(s.lazy(() => subscribedIamPrincipalInputSchema)),
    },
    { additionalProperties: s.json() },
  );
