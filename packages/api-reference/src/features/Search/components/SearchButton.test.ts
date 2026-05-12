import type { WorkspaceEventBus } from '@scalar/workspace-store/events'
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { computed } from 'vue'

import { API_REFERENCE_I18N_SYMBOL, createApiReferenceI18n } from '@/hooks/use-api-reference-i18n'

import SearchButton from './SearchButton.vue'

const createMockEventBus = (): WorkspaceEventBus => ({
  on: vi.fn(),
  once: vi.fn(),
  off: vi.fn(),
  emit: vi.fn(() => null),
})

describe('SearchButton', () => {
  it('renders translated search labels from i18n context', () => {
    const wrapper = mount(SearchButton, {
      global: {
        provide: {
          [API_REFERENCE_I18N_SYMBOL as symbol]: createApiReferenceI18n(
            computed(() => ({
              search: {
                command: 'Команда',
                label: 'Поиск',
                open: 'Открыть поиск',
              },
            })),
          ),
        },
      },
      props: {
        eventBus: createMockEventBus(),
      },
    })

    expect(wrapper.text()).toContain('Поиск')
    expect(wrapper.text()).toContain('Открыть поиск')
  })
})
