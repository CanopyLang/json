export const array: (p0: (p0: A) => Value, p1: Array<A>) => Value;

export const bool: (p0: boolean) => Value;

export const dict: (p0: (p0: K) => string, p1: (p0: V) => Value, p2: Dict<K, V>) => Value;

export const encode: (p0: number, p1: Value) => string;

export const float: (p0: number) => Value;

export const int: (p0: number) => Value;

export const list: (p0: (p0: A) => Value, p1: ReadonlyArray<A>) => Value;

export const null: Value;

export const object: (p0: ReadonlyArray<{ readonly a: string; readonly b: Value }>) => Value;

export const set: (p0: (p0: A) => Value, p1: Set<A>) => Value;

export const string: (p0: string) => Value;

export type Value = { readonly $: 'Value' };

