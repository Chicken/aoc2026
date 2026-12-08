import { memoize } from "@/function.ts";

const [seed, sPwStart, sPwLength] = Deno.readTextFileSync("input").trim().split("\n").map((l) => l.split(": ")[1]);
const pwStart = parseInt(sPwStart, 10) + 100000000000000;
const pwLength = parseInt(sPwLength, 10);

const getChar = memoize((n: number): string => {
    if (n < seed.length) return seed[n];
    // i suck at math
    const ti = n - seed.length;
    const tr = Math.floor((Math.sqrt(8 * ti + 1) - 1) / 2);
    const p = (tr * (tr + 1)) / 2;
    const pn = ((tr + 1) * (tr + 2)) / 2;
    const i = ti - p;
    const c = pn - p;
    const m = c - i - 1;
    return getChar(c - 1 + m);
});

let pw = "";
for (let i = pwStart; i < pwStart + pwLength; i++) pw += getChar(i - 1);
console.log(pw);
