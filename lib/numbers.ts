export function mod(a: number, b: number) {
    return ((a % b) + b) % b;
}

/**
 * @returns [quotient, remainder]
 */
export function divmod(a: number, b: number): [number, number] {
    return [Math.floor(a / b), mod(a, b)];
}

export function gcd(a: number, b: number): number {
    while (b) [a, b] = [b, a % b];
    return Math.abs(a);
}

export function gcdArray(arr: number[]): number {
    return arr.reduce(gcd, 0);
}

export function lcm(a: number, b: number): number {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a / gcd(a, b) * b);
}

export function lcmArray(arr: number[]): number {
    return arr.reduce(lcm, 1);
}

export function isPrime(n: number): boolean {
    if (!Number.isInteger(n) || n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
