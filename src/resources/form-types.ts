import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createFormTypeOutputSchema, type CreateFormTypeOutput } from "../models/create-form-type-output.js";
import { getFormTypeOutputSchema, type GetFormTypeOutput } from "../models/get-form-type-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsFormTypesRequestSchema,
  type V2DomainsFormTypesRequest,
} from "../models/v2-domains-form-types-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class FormTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Form Type
   *
   * @remarks
   * Creates a metadata form type. Prerequisites: The domain must exist and be in an ENABLED state.
   * The owning project must exist and be accessible. The name must be unique within the domain. For
   * custom form types, to indicate that a field should be searchable, annotate it with
   * \@amazon.datazone#searchable. By default, searchable fields are indexed for semantic search,
   * where related query terms will match the attribute value even if they are not stemmed or
   * keyword matches. To indicate that a field should be indexed for lexical search (which disables
   * semantic search but supports stemmed and partial matches), annotate it with
   * \@amazon.datazone#searchable(modes:["LEXICAL"]). To indicate that a field should be indexed for
   * technical identifier search (for more information on technical identifier search, see:
   * https://aws.amazon.com/blogs/big-data/streamline-data-discovery-with-precise-technical-identifier-search-in-amazon-sagemaker-unified-studio/),
   * annotate it with \@amazon.datazone#searchable(modes:["TECHNICAL"]). To denote that a field will
   * store glossary term ids (which are filterable via the Search/SearchListings APIs), annotate it
   * with \@amazon.datazone#glossaryterm("${GLOSSARY_ID}"), where
   *
   * @returns Success
   *
   * @throws {@link FormTypes.CreateFormTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFormType(
    request: FormTypes.CreateFormTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateFormTypeOutput, FormTypes.CreateFormTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/form-types"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsFormTypesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFormTypeOutputSchema },
        errorFactory: FormTypes.CreateFormTypeError,
      },
      options,
    );
  }

  /**
   * Delete Form Type
   *
   * @remarks
   * Deletes and metadata form type in Amazon DataZone. Prerequisites: The form type must exist in
   * the domain. The form type must not be in use by any asset types or assets. The domain must be
   * valid and accessible. User must have delete permissions on the form type. Any dependencies
   * (such as linked asset types) must be removed first.
   *
   * @returns Success
   *
   * @throws {@link FormTypes.DeleteFormTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFormType(
    request: FormTypes.DeleteFormTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, FormTypes.DeleteFormTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/form-types/{formTypeIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "formTypeIdentifier", value: request.formTypeIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: FormTypes.DeleteFormTypeError,
      },
      options,
    );
  }

  /**
   * Get Form Type
   *
   * @remarks
   * Gets a metadata form type in Amazon DataZone. Form types define the structure and validation
   * rules for collecting metadata about assets in Amazon DataZone. They act as templates that
   * ensure consistent metadata capture across similar types of assets, while allowing for
   * customization to meet specific organizational needs. Form types can include required fields,
   * validation rules, and dependencies, helping maintain high-quality metadata that makes data
   * assets more discoverable and usable. The form type with the specified identifier must exist in
   * the given domain. The domain must be valid and active. User must have permission on the form
   * type. The form type should not be deleted or in an invalid state. One use case for this API is
   * to determine whether a form field is indexed for search. A searchable field will be annotated
   * with \@amazon.datazone#searchable. By default, searchable fields are indexed for semantic
   * search, where related query terms will match the attribute value even if they are not stemmed
   * or keyword matches. If a field is indexed technical identifier search, it will be annotated
   * with \@amazon.datazone#searchable(modes:["TECHNICAL"]). If a field is indexed for lexical
   * search
   *
   * @returns Success
   *
   * @throws {@link FormTypes.GetFormTypeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFormType(
    request: FormTypes.GetFormTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFormTypeOutput, FormTypes.GetFormTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/form-types/{formTypeIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "formTypeIdentifier", value: request.formTypeIdentifier, schema: s.string() },
        ],
        query: [{ name: "revision", value: request.revision, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFormTypeOutputSchema },
        errorFactory: FormTypes.GetFormTypeError,
      },
      options,
    );
  }
}

export namespace FormTypes {
  export type CreateFormTypeRequest = {
    /** The ID of the Amazon DataZone domain in which this metadata form type is created. */
    domainIdentifier: string;
    body?: V2DomainsFormTypesRequest;
  };

  export class CreateFormTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFormTypeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DeleteFormTypeRequest = {
    /** The ID of the Amazon DataZone domain in which the metadata form type is deleted. */
    domainIdentifier: string;
    /** The ID of the metadata form type that is deleted. */
    formTypeIdentifier: string;
  };

  export class DeleteFormTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFormTypeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetFormTypeRequest = {
    /** The ID of the Amazon DataZone domain in which this metadata form type exists. */
    domainIdentifier: string;
    /** The ID of the metadata form type. */
    formTypeIdentifier: string;
    /** The revision of this metadata form type. */
    revision?: string;
  };

  export class GetFormTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFormTypeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
