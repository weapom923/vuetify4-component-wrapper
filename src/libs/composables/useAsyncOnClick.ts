import { type Ref, ref, computed, unref } from 'vue';

export const useAsyncOnClick = ({
  onClickAsync: onClickAsyncRef,
}: {
  onClickAsync: Readonly<Ref<((event: PointerEvent) => Promise<void>) | undefined>>;
}) => {
  const loading = ref<boolean>(false);

  const asyncOnClick = computed(() => {
    const onClickAsync = unref(onClickAsyncRef);
    if (onClickAsync === undefined) return undefined;
    return async (event: PointerEvent): Promise<void> => {
      if (loading.value) return;
      try {
        loading.value = true;
        await onClickAsync(event);
      } finally {
        loading.value = false;
      }
    };
  });

  return {
    loading,
    asyncOnClick,
  };
};
