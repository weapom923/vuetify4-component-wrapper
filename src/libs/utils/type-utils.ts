export type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false; 

export type Expect<T extends true> = T;

/**
 * ユニオン型の関数引数をインターセクション型に変換するユーティリティ型
 */
export type OverloadParameters<T> =
  T extends {
    (...args: infer Args1): any;
    (...args: infer Args2): any;
    (...args: infer Args3): any;
    (...args: infer Args4): any;
    (...args: infer Args5): any;
    (...args: infer Args6): any;
    (...args: infer Args7): any;
    (...args: infer Args8): any;
    (...args: infer Args9): any;
    (...args: infer Args10): any;
  } ? Args1 | Args2 | Args3 | Args4 | Args5 | Args6 | Args7 | Args8 | Args9 | Args10
  : T extends (...args: infer Args) => any ? Args : never;
