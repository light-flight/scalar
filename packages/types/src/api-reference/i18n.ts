import type { PartialDeep } from 'type-fest'

/**
 * UI text owned by `@scalar/api-reference`.
 *
 * OpenAPI content such as operation summaries, descriptions, schema names, and examples
 * is intentionally excluded because that content comes from the API description.
 */
export type ApiReferenceMessages = {
  agent: {
    ask: string
    askAgent: string
    close: string
    connectMcp: string
    copyMcpUrl: string
    generateMcp: string
    open: string
    openInChatGpt: string
    openInCursor: string
    openInVSCode: string
    unableToExport: string
    unknownError: string
  }
  auth: {
    accepts: string
    allOf: string
    authentication: string
    authOptional: string
    authRequired: string
    oneOf: string
    optional: string
    required: string
    requires: string
    title: string
  }
  callbacks: {
    label: string
  }
  client: {
    all: string
    heading: string
    language: string
    libraries: string
    library: string
    selectAll: string
  }
  common: {
    copyLink: string
    copyLinkTo: string
    deprecated: string
    more: string
    termsOfService: string
  }
  document: {
    download: string
    downloadJson: string
    downloadOpenApiDocument: string
    downloadYaml: string
    select: string
    selectApi: string
  }
  introduction: {
    ariaLabel: string
    loading: string
  }
  models: {
    heading: string
  }
  navigation: {
    closeMenu: string
    documentation: string
    models: string
    openMenu: string
    operations: string
    overview: string
    sidebar: string
    webhooks: string
  }
  operation: {
    body: string
    copyEndpointUrl: string
    operationDescription: string
    cookieParameters: string
    headerParameters: string
    headers: string
    hideHeaders: string
    pathParameters: string
    queryParameters: string
    request: string
    requestBody: string
    response: string
    responses: string
    showHeaders: string
    testRequest: string
  }
  response: {
    exampleResponses: string
    showSchema: string
    status: string
  }
  tag: {
    endpoints: string
    showAllEndpoints: string
  }
  schema: {
    additionalProperties: string
    childAttributes: string
    const: string
    default: string
    deprecated: string
    discriminator: string
    emptyObject: string
    enum: string
    example: string
    examples: string
    format: string
    hideChildAttributes: string
    hideValues: string
    nullable: string
    pattern: string
    readOnly: string
    required: string
    schema: string
    showAdditionalProperties: string
    showAllValues: string
    showChildAttributes: string
    showSchemaDetails: string
    type: string
    unique: string
    writeOnly: string
  }
  search: {
    command: string
    label: string
    navigate: string
    noResults: string
    open: string
    placeholder: string
    referenceSearch: string
    referenceSearchResults: string
    searchTheDocs: string
    select: string
    shortcutLabel: string
  }
  server: {
    label: string
    select: string
  }
  showMore: {
    button: string
  }
}

/** Override any subset of API reference UI strings. */
export type ApiReferenceI18n = PartialDeep<ApiReferenceMessages>
