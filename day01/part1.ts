import { freq, product, sortDesc } from "@/array.ts";

const input = Deno.readTextFileSync("input").trim().split("\n").map(Number);

const top = sortDesc([...freq(input).entries()], (v) => v[1]).slice(0, 3);

console.log(product(top.map((v) => v[0])));
