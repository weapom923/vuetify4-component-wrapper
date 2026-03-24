/**
 * ButtonBase を継承したコンポーネント群
 *
 * 実装上の注意:
 * - リアクティビティが失われるため、レンダー関数のクロージャの外で props を分割してはならない
 * - 新しい props を追加する場合は、第二引数の props を拡張する
 */

import { h, defineComponent, mergeProps } from 'vue';
import ButtonBase from '@/components/buttons/ButtonBase.vue';
import type { Equal, Expect } from '@/libs/utils/type-utils';
import type { PropsOf, SlotsOf, EmitsOf, EmitEventNames } from '@/libs/utils/vue-utils';
import { generateEmitProps } from '@/libs/utils/vue-utils';

type Base = typeof ButtonBase;

const emitProps = (emit: InstanceType<Base>['$emit']) => {
  const emitEventNames = ['group:selected'] as const;
  type _TypeAssert = Expect<Equal<EmitEventNames<Base>, (typeof emitEventNames)[number]>>;
  return generateEmitProps(emitEventNames, emit);
};

/**
 * 外部リンクを開くアイコンボタン
 * 
 * icon / target / rel に固定値をバインドし、props から除外することで
 * これらが変更できないことを型で表現する。
 * 同様に、href を必須にしてリンク先が必ず設定されることを型で保証する。
 */
export const OpenInNewIconButton = defineComponent<
  Omit<PropsOf<Base>, 'icon' | 'target' | 'rel'> & NonNullable<Pick<Base, 'href'>>,
  EmitsOf<Base>,
  string,
  SlotsOf<Base>
>(
  (props, { attrs, slots, emit }) =>
    () =>
      h(
        ButtonBase,
        mergeProps(attrs, props, emitProps(emit), {
          icon: 'mdi-open-in-new',
          target: '_blank',
          rel: 'noopener noreferrer',
        }),
        slots
      ),
  {
    props: ButtonBase.props,
    emits: ButtonBase.emits,
  }
);

/**
 * 登録または保存ボタン
 * 
 * prependIcon / text / color に固定値をバインドし、props から除外することで
 * これらが変更できないことを型で表現する。
 */
export const RegisterOrSaveButton = defineComponent<
  Omit<PropsOf<Base>, 'prependIcon' | 'text' | 'color'> & {
    register?: boolean;
  },
  EmitsOf<Base>,
  string,
  SlotsOf<Base>
>(
  (props_, { attrs, slots, emit }) => {
    return () => {
      const { register = false, ...props } = props_;
      return h(
        ButtonBase,
        mergeProps(attrs, props, emitProps(emit), {
          prependIcon: register ? 'mdi-plus' : 'mdi-content-save-outline',
          text: register ? '登録' : '保存',
          color: 'primary',
        }),
        slots
      );
    };
  },
  {
    props: { ...ButtonBase.props, register: { type: Boolean, default: false } },
    emits: ButtonBase.emits,
  }
);
