export function sum(arr: Iterable<number>) {
    let sum = 0;
    for (const val of arr) sum += val;
    return sum;
}

export function product(arr: Iterable<number>) {
    let prod = 1;
    for (const val of arr) prod *= val;
    return prod;
}

export function max(arr: Iterable<number>) {
    let result = -Infinity;
    for (const val of arr) result = Math.max(result, val);
    return result;
}

export function min(arr: Iterable<number>) {
    let result = Infinity;
    for (const val of arr) result = Math.min(result, val);
    return result;
}

export function freq<TEl>(arr: Iterable<TEl>) {
    const counts = new Map<TEl, number>();
    for (const val of arr) counts.set(val, (counts.get(val) ?? 0) + 1);
    return counts;
}

export function dedup<TEl>(arr: Iterable<TEl>) {
    return [...new Set(arr)];
}

export const groupBy = Object.groupBy.bind(Object);

/**
 * 1, 2, 3, ...
 */
export function sortAsc<TEl = number>(arr: TEl[], extract: (el: TEl) => number = (el: TEl) => el as number) {
    return arr.sort((a, b) => extract(a) - extract(b));
}

/**
 * 3, 2, 1, ...
 */
export function sortDesc<TEl = number>(arr: TEl[], extract: (el: TEl) => number = (el: TEl) => el as number) {
    return arr.sort((a, b) => extract(b) - extract(a));
}

interface Slicable<T> {
    slice: (start?: number, end?: number) => T;
    length: number;
}

export function* windows<T>(arr: Slicable<T>, length: number, step = 1) {
    for (let i = 0; i < arr.length - length + 1; i += step) {
        yield arr.slice(i, i + length);
    }
}

export function* chunks<T>(arr: Slicable<T>, length: number) {
    for (let i = 0; i < arr.length; i += length) {
        yield arr.slice(i, i + length);
    }
}

export function* permutations<TEl>(arr: TEl[], length: number): Generator<TEl[]> {
    if (length === 0 || length > arr.length) return;
    if (length === 1) {
        yield* arr.map((el) => [el]);
        return;
    }
    for (const [i, el] of arr.entries()) {
        const rest = arr.slice(0, i).concat(arr.slice(i + 1));
        for (const perm of permutations(rest, length - 1)) {
            yield [el, ...perm];
        }
    }
}

export function* combinations<TEl>(arr: TEl[], length: number): Generator<TEl[]> {
    if (length === 0 || length > arr.length) return;
    if (length === 1) {
        yield* arr.map((el) => [el]);
        return;
    }
    if (length === arr.length) {
        yield arr;
        return;
    }
    for (const [i, el] of arr.entries()) {
        const rest = arr.slice(i + 1);
        for (const comb of combinations(rest, length - 1)) {
            yield [el, ...comb];
        }
    }
}

export function pairs<TEl>(arr: TEl[]) {
    return combinations(arr, 2);
}
