import { chunks } from "@/array.ts";

const input = Deno.readTextFileSync("input").trim().split("\n").join("");

loop: for (let i = 1; i < input.length; i++) {
    const cs = [...chunks(input, i)];
    for (let j = 0; j < i; j++) {
        const count = cs.filter((c) => c[j] !== "?").length;
        const char = cs.find((c) => c[j] !== "?")?.[j];
        if (!(count === 0 || count === 1 || cs.every((c) => c[j] === char || c[j] === undefined || c[j] === "?"))) {
            continue loop;
        }
    }
    console.log(i);
    break;
}
