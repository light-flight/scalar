import { describe, expect, it } from 'vitest'
import { computed, ref } from 'vue'

import {
  type ApiReferenceI18nKey,
  createApiReferenceI18n,
  defaultMessages,
  mergeMessages,
} from './use-api-reference-i18n'

describe('use-api-reference-i18n', () => {
  it('returns default messages', () => {
    const i18n = createApiReferenceI18n(computed(() => undefined))

    expect(i18n.t('search.label')).toBe('Search')
    expect(i18n.t('operation.testRequest')).toBe('Test Request')
  })

  it('deep merges partial overrides with defaults', () => {
    const messages = mergeMessages(defaultMessages, {
      search: {
        label: 'Поиск',
      },
    })

    expect(messages.search.label).toBe('Поиск')
    expect(messages.search.open).toBe('Open Search')
  })

  it('interpolates variables', () => {
    const i18n = createApiReferenceI18n(computed(() => undefined))

    expect(i18n.t('tag.showAllEndpoints', { title: 'Users' })).toBe('Show all Users endpoints')
  })

  it('returns the key for missing runtime keys', () => {
    const i18n = createApiReferenceI18n(computed(() => undefined))

    expect(i18n.t('missing.key' as ApiReferenceI18nKey)).toBe('missing.key')
  })

  it('reacts to override changes', () => {
    const overrides = ref({
      search: {
        label: 'Поиск',
      },
    })
    const i18n = createApiReferenceI18n(computed(() => overrides.value))

    expect(i18n.t('search.label')).toBe('Поиск')

    overrides.value = {
      search: {
        label: 'Найти',
      },
    }

    expect(i18n.t('search.label')).toBe('Найти')
  })
})
