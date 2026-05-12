import { isObject } from '@scalar/helpers/object/is-object'
import type { ApiReferenceI18n, ApiReferenceMessages } from '@scalar/types/api-reference'
import { type ComputedRef, type InjectionKey, computed, inject, provide } from 'vue'

export const defaultMessages = {
  agent: {
    ask: 'Ask AI',
    askAgent: 'Ask AI Agent',
    close: 'Close Agent',
    connectMcp: 'Connect MCP',
    copyMcpUrl: 'Copy MCP Server URL',
    generateMcp: 'Generate MCP',
    open: 'Open',
    openInChatGpt: 'Open in ChatGPT',
    openInCursor: 'Open in Cursor',
    openInVSCode: 'Open in VS Code',
    unableToExport: 'Unable to export active document',
    unknownError: 'An unknown error occurred',
  },
  auth: {
    accepts: 'Accepts',
    allOf: 'all of:',
    authentication: 'authentication',
    authOptional: 'Auth Optional',
    authRequired: 'Auth Required',
    oneOf: 'one of:',
    optional: 'Optional',
    required: 'Required',
    requires: 'Requires',
    title: 'Authentication',
  },
  callbacks: {
    label: 'Callbacks',
  },
  client: {
    all: 'All',
    heading: 'Client Libraries',
    language: 'Language',
    libraries: 'Libraries',
    library: 'Library',
    selectAll: 'Select from all clients',
  },
  common: {
    copyLink: 'Copy link',
    copyLinkTo: 'Copy link to',
    deprecated: 'Deprecated',
    more: 'More',
    termsOfService: 'Terms of Service',
  },
  document: {
    download: 'Download',
    downloadJson: 'Download JSON',
    downloadOpenApiDocument: 'Download OpenAPI Document',
    downloadYaml: 'Download YAML',
    select: 'Select a document',
    selectApi: 'Select API',
  },
  introduction: {
    ariaLabel: 'Introduction',
    loading: 'Loading...',
  },
  models: {
    heading: 'Models',
  },
  navigation: {
    closeMenu: 'Close Menu',
    documentation: 'Open API Documentation for {title}',
    models: 'Models',
    openMenu: 'Open Menu',
    operations: 'Operations',
    overview: 'Overview',
    sidebar: 'Sidebar for {title}',
    webhooks: 'Webhooks',
  },
  operation: {
    body: 'Body',
    cookieParameters: 'Cookies',
    copyEndpointUrl: 'Copy endpoint URL',
    headerParameters: 'Headers',
    headers: 'Headers',
    hideHeaders: 'Hide Headers',
    operationDescription: 'Operation Description',
    pathParameters: 'Path Parameters',
    queryParameters: 'Query Parameters',
    request: 'Request',
    requestBody: 'Request Body',
    response: 'Response',
    responses: 'Responses',
    showHeaders: 'Show Headers',
    testRequest: 'Test Request',
  },
  response: {
    exampleResponses: 'Example Responses',
    showSchema: 'Show Schema',
    status: 'Status:',
  },
  schema: {
    additionalProperties: 'additional properties',
    childAttributes: 'Child Attributes',
    const: 'const:',
    default: 'Default',
    deprecated: 'deprecated',
    discriminator: 'Discriminator',
    emptyObject: 'Empty object',
    enum: 'enum',
    example: 'Example',
    examples: 'Examples',
    format: 'Format:',
    hideChildAttributes: 'Hide {name}',
    hideValues: 'Hide values',
    nullable: 'nullable',
    pattern: 'Pattern:',
    readOnly: 'read-only',
    required: 'required',
    schema: 'Schema',
    showAdditionalProperties: 'Show additional properties',
    showAllValues: 'Show all values',
    showChildAttributes: 'Show {name}',
    showSchemaDetails: 'Show Schema Details',
    type: 'Type:',
    unique: 'unique!',
    writeOnly: 'write-only',
  },
  tag: {
    endpoints: '{title} endpoints',
    showAllEndpoints: 'Show all {title} endpoints',
  },
  search: {
    command: 'Command',
    label: 'Search',
    navigate: 'Navigate',
    noResults: 'No results found',
    open: 'Open Search',
    placeholder: 'Search...',
    referenceSearch: 'Reference Search',
    referenceSearchResults: 'Reference Search Results',
    searchTheDocs: 'Search the docs',
    select: 'Select',
    shortcutLabel: 'Press up arrow / down arrow to navigate, enter to select, type to filter results',
  },
  server: {
    label: 'Server',
    select: 'Select server',
  },
  showMore: {
    button: 'Show More',
  },
} as const satisfies ApiReferenceMessages

type DotPath<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends Record<string, unknown>
      ? `${K}.${DotPath<T[K]>}`
      : never
}[keyof T & string]

export type ApiReferenceI18nKey = DotPath<ApiReferenceMessages>

type InterpolationVariables = Record<string, string | number>
type MessageRecord = {
  readonly [key: string]: string | MessageRecord
}
type PartialMessageRecord = {
  readonly [key: string]: string | PartialMessageRecord | undefined
}

type ApiReferenceI18nContext = {
  t: (key: ApiReferenceI18nKey, variables?: InterpolationVariables) => string
}

export const API_REFERENCE_I18N_SYMBOL = Symbol() as InjectionKey<ApiReferenceI18nContext>

const getValueAtDotPath = (messages: ApiReferenceMessages, key: ApiReferenceI18nKey): string | undefined => {
  const value = key.split('.').reduce<unknown>((acc, part) => (isObject(acc) ? acc[part] : undefined), messages)

  return typeof value === 'string' ? value : undefined
}

const interpolate = (message: string, variables?: InterpolationVariables): string => {
  if (!variables) {
    return message
  }

  return message.replace(/\{(\w+)\}/g, (match, key: string) => (key in variables ? String(variables[key]) : match))
}

const mergeMessageRecord = <T extends MessageRecord>(messages: T, overrides?: PartialMessageRecord): T => {
  if (!overrides) {
    return messages
  }

  return Object.fromEntries(
    Object.entries(messages).map(([key, value]) => {
      const override = overrides[key]

      if (typeof value === 'string') {
        return [key, typeof override === 'string' ? override : value]
      }

      if (isObject(value) && isObject(override)) {
        return [key, mergeMessageRecord(value, override)]
      }

      return [key, value]
    }),
  ) as T
}

export const mergeMessages = (messages: ApiReferenceMessages, overrides?: ApiReferenceI18n): ApiReferenceMessages => {
  return mergeMessageRecord(
    messages as unknown as MessageRecord,
    overrides as unknown as PartialMessageRecord | undefined,
  ) as unknown as ApiReferenceMessages
}

export const createApiReferenceI18n = (
  overrides: ComputedRef<ApiReferenceI18n | undefined>,
): ApiReferenceI18nContext => {
  const messages = computed(() => mergeMessages(defaultMessages, overrides.value))

  return {
    t: (key, variables) => interpolate(getValueAtDotPath(messages.value, key) ?? key, variables),
  }
}

export const provideApiReferenceI18n = (
  overrides: ComputedRef<ApiReferenceI18n | undefined>,
): ApiReferenceI18nContext => {
  const context = createApiReferenceI18n(overrides)
  provide(API_REFERENCE_I18N_SYMBOL, context)
  return context
}

const fallbackI18n = createApiReferenceI18n(computed(() => undefined))

export const useApiReferenceI18n = (): ApiReferenceI18nContext => inject(API_REFERENCE_I18N_SYMBOL, fallbackI18n)
