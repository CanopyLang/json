export const andThen: (p0: (p0: A) => Decoder<B>, p1: Decoder<A>) => Decoder<B>;

export const array: (p0: Decoder<A>) => Decoder<Array<A>>;

export const at: (p0: ReadonlyArray<string>, p1: Decoder<A>) => Decoder<A>;

export const bool: Decoder<boolean>;

export const decodeString: (p0: Decoder<A>, p1: string) => { readonly $: 'Ok'; readonly a: A } | { readonly $: 'Err'; readonly a: Error };

export const decodeValue: (p0: Decoder<A>, p1: Value) => { readonly $: 'Ok'; readonly a: A } | { readonly $: 'Err'; readonly a: Error };

export const dict: (p0: Decoder<A>) => Decoder<Dict<string, A>>;

export const errorToString: (p0: Error) => string;

export const fail: (p0: string) => Decoder<A>;

export const field: (p0: string, p1: Decoder<A>) => Decoder<A>;

export const float: Decoder<number>;

export const index: (p0: number, p1: Decoder<A>) => Decoder<A>;

export const int: Decoder<number>;

export const keyValuePairs: (p0: Decoder<A>) => Decoder<ReadonlyArray<{ readonly a: string; readonly b: A }>>;

export const lazy: (p0: (p0: void) => Decoder<A>) => Decoder<A>;

export const list: (p0: Decoder<A>) => Decoder<ReadonlyArray<A>>;

export const map: (p0: (p0: A) => VALUE, p1: Decoder<A>) => Decoder<VALUE>;

export const map2: (p0: (p0: A, p1: B) => VALUE, p1: Decoder<A>, p2: Decoder<B>) => Decoder<VALUE>;

export const map3: (p0: (p0: A, p1: B, p2: C) => VALUE, p1: Decoder<A>, p2: Decoder<B>, p3: Decoder<C>) => Decoder<VALUE>;

export const map4: (p0: (p0: A, p1: B, p2: C, p3: D) => VALUE, p1: Decoder<A>, p2: Decoder<B>, p3: Decoder<C>, p4: Decoder<D>) => Decoder<VALUE>;

export const map5: (p0: (p0: A, p1: B, p2: C, p3: D, p4: E) => VALUE, p1: Decoder<A>, p2: Decoder<B>, p3: Decoder<C>, p4: Decoder<D>, p5: Decoder<E>) => Decoder<VALUE>;

export const map6: (p0: (p0: A, p1: B, p2: C, p3: D, p4: E, p5: F) => VALUE, p1: Decoder<A>, p2: Decoder<B>, p3: Decoder<C>, p4: Decoder<D>, p5: Decoder<E>, p6: Decoder<F>) => Decoder<VALUE>;

export const map7: (p0: (p0: A, p1: B, p2: C, p3: D, p4: E, p5: F, p6: G) => VALUE, p1: Decoder<A>, p2: Decoder<B>, p3: Decoder<C>, p4: Decoder<D>, p5: Decoder<E>, p6: Decoder<F>, p7: Decoder<G>) => Decoder<VALUE>;

export const map8: (p0: (p0: A, p1: B, p2: C, p3: D, p4: E, p5: F, p6: G, p7: H) => VALUE, p1: Decoder<A>, p2: Decoder<B>, p3: Decoder<C>, p4: Decoder<D>, p5: Decoder<E>, p6: Decoder<F>, p7: Decoder<G>, p8: Decoder<H>) => Decoder<VALUE>;

export const maybe: (p0: Decoder<A>) => Decoder<{ readonly $: 'Just'; readonly a: A } | { readonly $: 'Nothing' }>;

export const null: (p0: A) => Decoder<A>;

export const nullable: (p0: Decoder<A>) => Decoder<{ readonly $: 'Just'; readonly a: A } | { readonly $: 'Nothing' }>;

export const oneOf: (p0: ReadonlyArray<Decoder<A>>) => Decoder<A>;

export const oneOrMore: (p0: (p0: A, p1: ReadonlyArray<A>) => VALUE, p1: Decoder<A>) => Decoder<VALUE>;

export const string: Decoder<string>;

export const succeed: (p0: A) => Decoder<A>;

export const value: Decoder<Value>;

export type Decoder<A> = { readonly $: 'Decoder' };

export type Error = { readonly $: 'Field'; readonly a: string; readonly b: Error } | { readonly $: 'Index'; readonly a: number; readonly b: Error } | { readonly $: 'OneOf'; readonly a: ReadonlyArray<Error> } | { readonly $: 'Failure'; readonly a: string; readonly b: Value };

export type Value = Value;

