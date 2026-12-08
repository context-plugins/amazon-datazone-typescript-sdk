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
import { createNotebookOutputSchema, type CreateNotebookOutput } from "../models/create-notebook-output.js";
import { getNotebookOutputSchema, type GetNotebookOutput } from "../models/get-notebook-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listNotebooksOutputSchema, type ListNotebooksOutput } from "../models/list-notebooks-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  sortByAmazonDataZoneNotebooksApiSchema,
  type SortByAmazonDataZoneNotebooksApi,
} from "../models/sort-by-amazon-data-zone-notebooks-api.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { statusListNotebooksSchema, type StatusListNotebooks } from "../models/status-list-notebooks.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { typeListNotebooksSchema, type TypeListNotebooks } from "../models/type-list-notebooks.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { updateNotebookOutputSchema, type UpdateNotebookOutput } from "../models/update-notebook-output.js";
import {
  v2DomainsNotebooksRequestUpdateNotebookSchema,
  type V2DomainsNotebooksRequestUpdateNotebook,
} from "../models/v2-domains-notebooks-request-update-notebook.js";
import {
  v2DomainsNotebooksRequestSchema,
  type V2DomainsNotebooksRequest,
} from "../models/v2-domains-notebooks-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Notebooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Notebook
   *
   * @remarks
   * Creates a notebook in Amazon SageMaker Unified Studio. A notebook is a collaborative document
   * within a project that contains code cells for interactive computing.
   *
   * @returns Success
   *
   * @throws {@link Notebooks.CreateNotebookError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNotebook(
    request: Notebooks.CreateNotebookRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateNotebookOutput, Notebooks.CreateNotebookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebooks"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsNotebooksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createNotebookOutputSchema },
        errorFactory: Notebooks.CreateNotebookError,
      },
      options,
    );
  }

  /**
   * Delete Notebook
   *
   * @remarks
   * Deletes a notebook in Amazon SageMaker Unified Studio.
   *
   * @returns Success
   *
   * @throws {@link Notebooks.DeleteNotebookError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNotebook(
    request: Notebooks.DeleteNotebookRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Notebooks.DeleteNotebookError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebooks/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Notebooks.DeleteNotebookError,
      },
      options,
    );
  }

  /**
   * Get Notebook
   *
   * @remarks
   * Gets the details of a notebook in Amazon SageMaker Unified Studio.
   *
   * @returns Success
   *
   * @throws {@link Notebooks.GetNotebookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNotebook(
    request: Notebooks.GetNotebookRequest,
    options?: RequestOptions,
  ): ApiPromise<GetNotebookOutput, Notebooks.GetNotebookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebooks/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getNotebookOutputSchema },
        errorFactory: Notebooks.GetNotebookError,
      },
      options,
    );
  }

  /**
   * List Notebooks
   *
   * @remarks
   * Lists notebooks in Amazon SageMaker Unified Studio.
   *
   * @returns Success
   *
   * @throws {@link Notebooks.ListNotebooksError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNotebooks(
    request: Notebooks.ListNotebooksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListNotebooksOutput, Notebooks.ListNotebooksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebooks"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "owningProjectIdentifier", value: request.owningProjectIdentifier, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          {
            name: "sortBy",
            value: request.sortBy,
            schema: s.optional(s.lazy(() => sortByAmazonDataZoneNotebooksApiSchema)),
          },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListNotebooksSchema)),
          },
          { name: "type", value: request.type, schema: s.optional(s.lazy(() => typeListNotebooksSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listNotebooksOutputSchema },
        errorFactory: Notebooks.ListNotebooksError,
      },
      options,
    );
  }

  /**
   * Update Notebook
   *
   * @remarks
   * Updates a notebook in Amazon SageMaker Unified Studio.
   *
   * @returns Success
   *
   * @throws {@link Notebooks.UpdateNotebookError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateNotebook(
    request: Notebooks.UpdateNotebookRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateNotebookOutput, Notebooks.UpdateNotebookError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebooks/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsNotebooksRequestUpdateNotebookSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateNotebookOutputSchema },
        errorFactory: Notebooks.UpdateNotebookError,
      },
      options,
    );
  }
}

export namespace Notebooks {
  export type CreateNotebookRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which to create the notebook.
     */
    domainIdentifier: string;
    body?: V2DomainsNotebooksRequest;
  };

  export class CreateNotebookError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNotebookError> = [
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

  export type DeleteNotebookRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which the notebook exists.
     */
    domainIdentifier: string;
    /** The identifier of the notebook to delete. */
    identifier: string;
  };

  export class DeleteNotebookError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNotebookError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetNotebookRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which the notebook exists.
     */
    domainIdentifier: string;
    /** The identifier of the notebook. */
    identifier: string;
  };

  export class GetNotebookError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNotebookError> = [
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

  export type ListNotebooksRequest = {
    /** The identifier of the Amazon SageMaker Unified Studio domain in which to list notebooks. */
    domainIdentifier: string;
    /** The identifier of the project that owns the notebooks. */
    owningProjectIdentifier: string;
    /**
     * The maximum number of notebooks to return in a single call. When the number of notebooks
     * exceeds the value of MaxResults, the response contains a NextToken value.
     */
    maxResults?: number;
    /** The sort order for the results. */
    sortOrder?: SortOrder;
    /** The field to sort the results by. */
    sortBy?: SortByAmazonDataZoneNotebooksApi;
    /** The status to filter notebooks by. */
    status?: StatusListNotebooks;
    /** The type to filter notebooks by. */
    type?: TypeListNotebooks;
    /**
     * When the number of notebooks is greater than the default value for the MaxResults parameter,
     * or if you explicitly specify a value for MaxResults that is less than the number of
     * notebooks, the response includes a pagination token named NextToken. You can specify this
     * NextToken value in a subsequent call to ListNotebooks to list the next set of notebooks.
     */
    nextToken?: string;
  };

  export class ListNotebooksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNotebooksError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateNotebookRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which the notebook exists.
     */
    domainIdentifier: string;
    /** The identifier of the notebook to update. */
    identifier: string;
    body?: V2DomainsNotebooksRequestUpdateNotebook;
  };

  export class UpdateNotebookError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNotebookError> = [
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
}
