import { useConstantStore } from '~/stores/constants'

export function useBuilderConstants() {
  const constants = useConstantStore()
  const failed = ref(false)
  const loading = ref(false)

  async function load() {
    loading.value = true
    failed.value = false
    try {
      await constants.getConstants()
    } catch {
      failed.value = true
    } finally {
      loading.value = false
    }
  }

  return { failed, loading, load }
}
