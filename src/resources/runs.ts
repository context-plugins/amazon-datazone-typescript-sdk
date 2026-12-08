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
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDataSourceRunsOutputSchema,
  type ListDataSourceRunsOutput,
} from "../models/list-data-source-runs-output.js";
import { listJobRunsOutputSchema, type ListJobRunsOutput } from "../models/list-job-runs-output.js";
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
  startDataSourceRunOutputSchema,
  type StartDataSourceRunOutput,
} from "../models/start-data-source-run-output.js";
import {
  statusListDataSourceRunsSchema,
  type StatusListDataSourceRuns,
} from "../models/status-list-data-source-runs.js";
import { statusListJobRunsSchema, type StatusListJobRuns } from "../models/status-list-job-runs.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsDataSourcesRunsRequestSchema,
  type V2DomainsDataSourcesRunsRequest,
} from "../models/v2-domains-data-sources-runs-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Runs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Data Source Runs
   *
   * @remarks
   * Lists data source runs in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Runs.ListDataSourceRunsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataSourceRuns(
    request: Runs.ListDataSourceRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSourceRunsOutput, Runs.ListDataSourceRunsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/data-sources/{dataSourceIdentifier}/runs",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "dataSourceIdentifier", value: request.dataSourceIdentifier, schema: s.string() },
        ],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListDataSourceRunsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataSourceRunsOutputSchema },
        errorFactory: Runs.ListDataSourceRunsError,
      },
      options,
    );
  }

  /**
   * List Job Runs
   *
   * @remarks
   * Lists job runs.
   *
   * @returns Success
   *
   * @throws {@link Runs.ListJobRunsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobRuns(
    request: Runs.ListJobRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobRunsOutput, Runs.ListJobRunsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/jobs/{jobIdentifier}/runs"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() },
        ],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListJobRunsSchema)),
          },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobRunsOutputSchema },
        errorFactory: Runs.ListJobRunsError,
      },
      options,
    );
  }

  /**
   * Start Data Source Run
   *
   * @remarks
   * Start the run of the specified data source in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Runs.StartDataSourceRunError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startDataSourceRun(
    request: Runs.StartDataSourceRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDataSourceRunOutput, Runs.StartDataSourceRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/data-sources/{dataSourceIdentifier}/runs",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "dataSourceIdentifier", value: request.dataSourceIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsDataSourcesRunsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startDataSourceRunOutputSchema },
        errorFactory: Runs.StartDataSourceRunError,
      },
      options,
    );
  }
}

export namespace Runs {
  export type ListDataSourceRunsRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which to invoke the ListDataSourceRuns
     * action.
     */
    domainIdentifier: string;
    /** The identifier of the data source. */
    dataSourceIdentifier: string;
    /** The status of the data source. */
    status?: StatusListDataSourceRuns;
    /**
     * When the number of runs is greater than the default value for the MaxResults parameter, or if
     * you explicitly specify a value for MaxResults that is less than the number of runs, the
     * response includes a pagination token named NextToken. You can specify this NextToken value in
     * a subsequent call to ListDataSourceRuns to list the next set of runs.
     */
    nextToken?: string;
    /**
     * The maximum number of runs to return in a single call to ListDataSourceRuns. When the number
     * of runs to be listed is greater than the value of MaxResults, the response contains a
     * NextToken value that you can use in a subsequent call to ListDataSourceRuns to list the next
     * set of runs.
     */
    maxResults?: number;
  };

  export class ListDataSourceRunsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListDataSourceRunsError> = [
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

  export type ListJobRunsRequest = {
    /** The ID of the domain where you want to list job runs. */
    domainIdentifier: string;
    /** The ID of the job run. */
    jobIdentifier: string;
    /** The status of a job run. */
    status?: StatusListJobRuns;
    /** Specifies the order in which job runs are to be sorted. */
    sortOrder?: SortOrder;
    /**
     * When the number of job runs is greater than the default value for the MaxResults parameter,
     * or if you explicitly specify a value for MaxResults that is less than the number of job runs,
     * the response includes a pagination token named NextToken. You can specify this NextToken
     * value in a subsequent call to ListJobRuns to list the next set of job runs.
     */
    nextToken?: string;
    /**
     * The maximum number of job runs to return in a single call to ListJobRuns. When the number of
     * job runs to be listed is greater than the value of MaxResults, the response contains a
     * NextToken value that you can use in a subsequent call to ListJobRuns to list the next set of
     * job runs.
     */
    maxResults?: number;
  };

  export class ListJobRunsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobRunsError> = [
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

  export type StartDataSourceRunRequest = {
    /** The identifier of the Amazon DataZone domain in which to start a data source run. */
    domainIdentifier: string;
    /** The identifier of the data source. */
    dataSourceIdentifier: string;
    body?: V2DomainsDataSourcesRunsRequest;
  };

  export class StartDataSourceRunError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartDataSourceRunError> = [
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
