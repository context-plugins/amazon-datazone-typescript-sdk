import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type Region = {
  /** The Amazon Web Services Region name. */
  regionName?: string;
  /** The region name path. */
  regionNamePath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionSchema: Schema<Region> = s.object<Region>(
  {
    regionName: s.optional(s.string()),
    regionNamePath: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
