<script setup lang="ts">
import { toRef, mergeProps, type ExtractPublicPropTypes, computed } from 'vue';
import { useAsyncOnClick } from '@/libs/composables/useAsyncOnClick';
import type { makeVBtnProps, VBtn } from 'vuetify/lib/components/VBtn/VBtn.d.ts';
import type { Equal, Expect } from '@/libs/utils/type-utils';

/**
 * 独自の拡張 props
 * 
 * onClickAsync
 * - クリック時に発火する非同期コールバック関数。
 *   コールバックの実行中はボタンを強制的に loading 状態にする。
 */
type ExtendedProps = {
  onClickAsync?: (event: PointerEvent) => Promise<void>;
};

/**
 * VBtn の props
 */
type VBtnProps = ExtractPublicPropTypes<ReturnType<typeof makeVBtnProps>>;

/**
 * VBtn の slots
 */
type VBtnSlots = VBtn['$slots'];

/**
 * VBtn の emits
 * 
 * defineEmits の型引数に直接渡すことのできる型定義は公開されていないため、
 * ラッパーコンポーネント側で独自に定義する必要がある。
 * Expect と Equal を使って、VBtn の emits と同じ型であることをアサートしている。
 */
type VBtnEmits = {
  (e: 'group:selected', val: { value: boolean }): void;
};
type _TypeAssert = Expect<Equal<VBtnEmits, VBtn['$emit']>>;

/**
 * define マクロにより、コンポーネントの型を定義する。
 */
const { onClickAsync, loading, ...props } = defineProps<VBtnProps & ExtendedProps>();
const slots = defineSlots<VBtnSlots>();
const emits = defineEmits<VBtnEmits>();

/**
 * 独自拡張の実装
 */
const { loading: internalLoading, asyncOnClick } = useAsyncOnClick({
  onClickAsync: toRef(() => onClickAsync),
});
const mergedLoading = computed(() => (internalLoading.value || loading) ?? false);
</script>

<template>
  <VBtn
    v-bind="mergeProps(props, { loading: mergedLoading })"
    @click="asyncOnClick"
    @group:selected="emits('group:selected', $event)"
  >
    <!--
      スロットをフォワードする。
      スロットプロパティがあるコンポーネントでは、以下のようにスロットプロパティもバインドする。
      <template
        v-for="(_, name) in slots"
        #[name]="slotProps"
      >
        <slot
          :name="name"
          v-bind="slotProps"
        >
        </slot>
      </template>
    -->
    <template
      v-for="(_, name) in slots"
      #[name]
    >
      <slot :name="name"></slot>
    </template>
  </VBtn>
</template>
