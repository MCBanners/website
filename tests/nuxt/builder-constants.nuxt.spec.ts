import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useBuilderConstants } from '~/composables/useBuilderConstants'
import { fixtureConstants } from '../fixtures/banner-fixtures'

function jsonResponse(body: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response
}

describe('builder constants loading', () => {
  beforeEach(() => setActivePinia(createPinia()))
  afterEach(() => vi.unstubAllGlobals())

  it('shows a recoverable failure and retries on user request', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse({}, 503))
      .mockResolvedValueOnce(jsonResponse(fixtureConstants))
    vi.stubGlobal('fetch', fetchMock)
    const builderConstants = useBuilderConstants()

    await builderConstants.load()
    expect(builderConstants.failed.value).toBe(true)

    await builderConstants.load()
    expect(builderConstants.failed.value).toBe(false)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('reuses an entry prefetch that is still pending', async () => {
    let resolveConstants: (response: Response) => void = () => {}
    const fetchMock = vi.fn<typeof fetch>(
      () =>
        new Promise<Response>((resolve) => {
          resolveConstants = resolve
        }),
    )
    vi.stubGlobal('fetch', fetchMock)
    const builderConstants = useBuilderConstants()

    const prefetch = builderConstants.load()
    const builderLoad = builderConstants.load()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    resolveConstants(jsonResponse(fixtureConstants))
    await Promise.all([prefetch, builderLoad])

    expect(builderConstants.failed.value).toBe(false)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
