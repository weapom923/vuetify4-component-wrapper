import { capitalize } from 'vue';
import type { Component, ComponentInstance, PublicProps, SlotsType } from 'vue';
import type { OverloadParameters } from '@/libs/utils/type-utils';

/**
 * コンポーネントの props 定義を抽出するユーティリティ型
 */
export type PropsOf<T extends Component> = Omit<ComponentInstance<T>['$props'], keyof PublicProps>;

/**
 * コンポーネントの slot 定義を抽出するユーティリティ型
 */
export type SlotsOf<T extends Component> = SlotsType<ComponentInstance<T>['$slots']>;

/**
 * コンポーネントの関数スタイルの emits 定義を抽出するユーティリティ型
 */
type RemoveThisType<T> = T extends infer U & ThisType<any> ? U : T;
export type EmitsOf<T extends Component> = T extends { emits?: infer E }
  ? RemoveThisType<Exclude<NonNullable<E>, string[]>>
  : never;

export type EmitEventNames<T extends Component> = OverloadParameters<ComponentInstance<T>['$emit']>[0];

/**
 * setup 関数の第二引数の emit を props に変換するユーティリティ関数
 */
export const generateEmitProps = <
  EventNames extends ReadonlyArray<string>,
  EventName extends EventNames[number],
>(
  emitEventNames: EventNames,
  emit: (e: EventName, ...args: any[]) => void
) => {
  return Object.fromEntries(
    emitEventNames.map((e) => [`on${capitalize(e)}`, (...v: any[]) => emit(e as EventName, ...v)])
  );
};
