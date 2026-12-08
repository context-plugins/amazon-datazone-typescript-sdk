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
import { getNotebookRunOutputSchema, type GetNotebookRunOutput } from "../models/get-notebook-run-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listNotebookRunsOutputSchema,
  type ListNotebookRunsOutput,
} from "../models/list-notebook-runs-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import {
  startNotebookRunOutputSchema,
  type StartNotebookRunOutput,
} from "../models/start-notebook-run-output.js";
import {
  statusListNotebookRunsSchema,
  type StatusListNotebookRuns,
} from "../models/status-list-notebook-runs.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsNotebookRunsRequestSchema,
  type V2DomainsNotebookRunsRequest,
} from "../models/v2-domains-notebook-runs-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class NotebookRuns {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Notebook Run
   *
   * @remarks
   * Gets the details of a notebook run in Amazon SageMaker Unified Studio.
   *
   * @returns Success
   *
   * @throws {@link NotebookRuns.GetNotebookRunError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNotebookRun(
    request: NotebookRuns.GetNotebookRunRequest,
    options?: RequestOptions,
  ): ApiPromise<GetNotebookRunOutput, NotebookRuns.GetNotebookRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebook-runs/{identifier}"),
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
        success: { kind: "json", schema: getNotebookRunOutputSchema },
        errorFactory: NotebookRuns.GetNotebookRunError,
      },
      options,
    );
  }

  /**
   * List Notebook Runs
   *
   * @remarks
   * Lists notebook runs in Amazon SageMaker Unified Studio.
   *
   * @returns Success
   *
   * @throws {@link NotebookRuns.ListNotebookRunsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNotebookRuns(
    request: NotebookRuns.ListNotebookRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListNotebookRunsOutput, NotebookRuns.ListNotebookRunsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebook-runs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "owningProjectIdentifier", value: request.owningProjectIdentifier, schema: s.string() },
          { name: "notebookIdentifier", value: request.notebookIdentifier, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListNotebookRunsSchema)),
          },
          { name: "scheduleIdentifier", value: request.scheduleIdentifier, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listNotebookRunsOutputSchema },
        errorFactory: NotebookRuns.ListNotebookRunsError,
      },
      options,
    );
  }

  /**
   * Start Notebook Run
   *
   * @remarks
   * Starts a notebook run in Amazon SageMaker Unified Studio. A notebook run represents the
   * execution of an Amazon SageMaker notebook within a project. You can configure compute, network,
   * timeout, and environment settings for the run.
   *
   * @returns Success
   *
   * @throws {@link NotebookRuns.StartNotebookRunError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startNotebookRun(
    request: NotebookRuns.StartNotebookRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StartNotebookRunOutput, NotebookRuns.StartNotebookRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebook-runs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsNotebookRunsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNotebookRunOutputSchema },
        errorFactory: NotebookRuns.StartNotebookRunError,
      },
      options,
    );
  }
}

export namespace NotebookRuns {
  export type GetNotebookRunRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which the notebook run
     * exists.
     */
    domainIdentifier: string;
    /** The identifier of the notebook run. */
    identifier: string;
  };

  export class GetNotebookRunError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNotebookRunError> = [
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

  export type ListNotebookRunsRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which to list notebook runs.
     */
    domainIdentifier: string;
    /** The identifier of the project that owns the notebook runs. */
    owningProjectIdentifier: string;
    /** The identifier of the notebook to filter runs by. */
    notebookIdentifier?: string;
    /** The status to filter notebook runs by. */
    status?: StatusListNotebookRuns;
    /** The identifier of the schedule to filter notebook runs by. */
    scheduleIdentifier?: string;
    /**
     * The maximum number of notebook runs to return in a single call. When the number of notebook
     * runs exceeds the value of MaxResults, the response contains a NextToken value.
     */
    maxResults?: number;
    /** The sort order for the results. */
    sortOrder?: SortOrder;
    /**
     * When the number of notebook runs is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of notebook runs, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListNotebookRuns to list the next set of
     * notebook runs.
     */
    nextToken?: string;
  };

  export class ListNotebookRunsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNotebookRunsError> = [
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

  export type StartNotebookRunRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which the notebook run is
     * started.
     */
    domainIdentifier: string;
    body?: V2DomainsNotebookRunsRequest;
  };

  export class StartNotebookRunError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartNotebookRunError> = [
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
}
