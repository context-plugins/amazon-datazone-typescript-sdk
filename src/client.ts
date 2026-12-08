import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccountPools } from "./resources/account-pools.js";
import { Actions } from "./resources/actions.js";
import { AssetTypes } from "./resources/asset-types.js";
import { Assets } from "./resources/assets.js";
import { Connections } from "./resources/connections.js";
import { DataExportConfiguration } from "./resources/data-export-configuration.js";
import { DataProducts } from "./resources/data-products.js";
import { DataSources } from "./resources/data-sources.js";
import { Designations } from "./resources/designations.js";
import { DomainUnits } from "./resources/domain-units.js";
import { Domains } from "./resources/domains.js";
import { EnvironmentBlueprintConfigurations } from "./resources/environment-blueprint-configurations.js";
import { EnvironmentBlueprints } from "./resources/environment-blueprints.js";
import { EnvironmentProfiles } from "./resources/environment-profiles.js";
import { Environments } from "./resources/environments.js";
import { Filters } from "./resources/filters.js";
import { FormTypes } from "./resources/form-types.js";
import { Glossaries } from "./resources/glossaries.js";
import { GlossaryTerms } from "./resources/glossary-terms.js";
import { GroupProfiles } from "./resources/group-profiles.js";
import { Lineage } from "./resources/lineage.js";
import { Listings } from "./resources/listings.js";
import { MetadataGenerationRuns } from "./resources/metadata-generation-runs.js";
import { NotebookRuns } from "./resources/notebook-runs.js";
import { Notebooks } from "./resources/notebooks.js";
import { Operations } from "./resources/operations.js";
import { ProjectProfiles } from "./resources/project-profiles.js";
import { Projects } from "./resources/projects.js";
import { Revisions } from "./resources/revisions.js";
import { Rules } from "./resources/rules.js";
import { Runs } from "./resources/runs.js";
import { SubscriptionGrants } from "./resources/subscription-grants.js";
import { SubscriptionRequests } from "./resources/subscription-requests.js";
import { SubscriptionTargets } from "./resources/subscription-targets.js";
import { Subscriptions } from "./resources/subscriptions.js";
import { Tags } from "./resources/tags.js";
import { TimeSeriesDataPoints } from "./resources/time-series-data-points.js";
import { UserProfiles } from "./resources/user-profiles.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon DataZone. 5 operation(s).
 */
export class AmazonDatazoneClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accountPools?: AccountPools;
  #actions?: Actions;
  #assetTypes?: AssetTypes;
  #assets?: Assets;
  #connections?: Connections;
  #dataExportConfiguration?: DataExportConfiguration;
  #dataProducts?: DataProducts;
  #dataSources?: DataSources;
  #designations?: Designations;
  #domainUnits?: DomainUnits;
  #domains?: Domains;
  #environmentBlueprintConfigurations?: EnvironmentBlueprintConfigurations;
  #environmentBlueprints?: EnvironmentBlueprints;
  #environmentProfiles?: EnvironmentProfiles;
  #environments?: Environments;
  #filters?: Filters;
  #formTypes?: FormTypes;
  #glossaries?: Glossaries;
  #glossaryTerms?: GlossaryTerms;
  #groupProfiles?: GroupProfiles;
  #lineage?: Lineage;
  #listings?: Listings;
  #metadataGenerationRuns?: MetadataGenerationRuns;
  #notebookRuns?: NotebookRuns;
  #notebooks?: Notebooks;
  #operations?: Operations;
  #projectProfiles?: ProjectProfiles;
  #projects?: Projects;
  #revisions?: Revisions;
  #rules?: Rules;
  #runs?: Runs;
  #subscriptionGrants?: SubscriptionGrants;
  #subscriptionRequests?: SubscriptionRequests;
  #subscriptionTargets?: SubscriptionTargets;
  #subscriptions?: Subscriptions;
  #tags?: Tags;
  #timeSeriesDataPoints?: TimeSeriesDataPoints;
  #userProfiles?: UserProfiles;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_DATAZONE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonDatazoneClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accountPools(): AccountPools {
    return (this.#accountPools ??= new AccountPools(this.#rawClient, this.#servers, this.#auth));
  }

  get actions(): Actions {
    return (this.#actions ??= new Actions(this.#rawClient, this.#servers, this.#auth));
  }

  get assetTypes(): AssetTypes {
    return (this.#assetTypes ??= new AssetTypes(this.#rawClient, this.#servers, this.#auth));
  }

  get assets(): Assets {
    return (this.#assets ??= new Assets(this.#rawClient, this.#servers, this.#auth));
  }

  get connections(): Connections {
    return (this.#connections ??= new Connections(this.#rawClient, this.#servers, this.#auth));
  }

  get dataExportConfiguration(): DataExportConfiguration {
    return (this.#dataExportConfiguration ??= new DataExportConfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dataProducts(): DataProducts {
    return (this.#dataProducts ??= new DataProducts(this.#rawClient, this.#servers, this.#auth));
  }

  get dataSources(): DataSources {
    return (this.#dataSources ??= new DataSources(this.#rawClient, this.#servers, this.#auth));
  }

  get designations(): Designations {
    return (this.#designations ??= new Designations(this.#rawClient, this.#servers, this.#auth));
  }

  get domainUnits(): DomainUnits {
    return (this.#domainUnits ??= new DomainUnits(this.#rawClient, this.#servers, this.#auth));
  }

  get domains(): Domains {
    return (this.#domains ??= new Domains(this.#rawClient, this.#servers, this.#auth));
  }

  get environmentBlueprintConfigurations(): EnvironmentBlueprintConfigurations {
    return (this.#environmentBlueprintConfigurations ??= new EnvironmentBlueprintConfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get environmentBlueprints(): EnvironmentBlueprints {
    return (this.#environmentBlueprints ??= new EnvironmentBlueprints(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get environmentProfiles(): EnvironmentProfiles {
    return (this.#environmentProfiles ??= new EnvironmentProfiles(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get environments(): Environments {
    return (this.#environments ??= new Environments(this.#rawClient, this.#servers, this.#auth));
  }

  get filters(): Filters {
    return (this.#filters ??= new Filters(this.#rawClient, this.#servers, this.#auth));
  }

  get formTypes(): FormTypes {
    return (this.#formTypes ??= new FormTypes(this.#rawClient, this.#servers, this.#auth));
  }

  get glossaries(): Glossaries {
    return (this.#glossaries ??= new Glossaries(this.#rawClient, this.#servers, this.#auth));
  }

  get glossaryTerms(): GlossaryTerms {
    return (this.#glossaryTerms ??= new GlossaryTerms(this.#rawClient, this.#servers, this.#auth));
  }

  get groupProfiles(): GroupProfiles {
    return (this.#groupProfiles ??= new GroupProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get lineage(): Lineage {
    return (this.#lineage ??= new Lineage(this.#rawClient, this.#servers, this.#auth));
  }

  get listings(): Listings {
    return (this.#listings ??= new Listings(this.#rawClient, this.#servers, this.#auth));
  }

  get metadataGenerationRuns(): MetadataGenerationRuns {
    return (this.#metadataGenerationRuns ??= new MetadataGenerationRuns(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get notebookRuns(): NotebookRuns {
    return (this.#notebookRuns ??= new NotebookRuns(this.#rawClient, this.#servers, this.#auth));
  }

  get notebooks(): Notebooks {
    return (this.#notebooks ??= new Notebooks(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get projectProfiles(): ProjectProfiles {
    return (this.#projectProfiles ??= new ProjectProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get projects(): Projects {
    return (this.#projects ??= new Projects(this.#rawClient, this.#servers, this.#auth));
  }

  get revisions(): Revisions {
    return (this.#revisions ??= new Revisions(this.#rawClient, this.#servers, this.#auth));
  }

  get rules(): Rules {
    return (this.#rules ??= new Rules(this.#rawClient, this.#servers, this.#auth));
  }

  get runs(): Runs {
    return (this.#runs ??= new Runs(this.#rawClient, this.#servers, this.#auth));
  }

  get subscriptionGrants(): SubscriptionGrants {
    return (this.#subscriptionGrants ??= new SubscriptionGrants(this.#rawClient, this.#servers, this.#auth));
  }

  get subscriptionRequests(): SubscriptionRequests {
    return (this.#subscriptionRequests ??= new SubscriptionRequests(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get subscriptionTargets(): SubscriptionTargets {
    return (this.#subscriptionTargets ??= new SubscriptionTargets(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get subscriptions(): Subscriptions {
    return (this.#subscriptions ??= new Subscriptions(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get timeSeriesDataPoints(): TimeSeriesDataPoints {
    return (this.#timeSeriesDataPoints ??= new TimeSeriesDataPoints(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get userProfiles(): UserProfiles {
    return (this.#userProfiles ??= new UserProfiles(this.#rawClient, this.#servers, this.#auth));
  }
}
