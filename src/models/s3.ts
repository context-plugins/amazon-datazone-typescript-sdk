import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const S3 = {
  Read: "READ",
  Write: "WRITE",
} as const;
export type S3 = (typeof S3)[keyof typeof S3] | (string & {});

export const s3Schema: EnumSchema<S3> = s.enumOf<S3>(S3);
