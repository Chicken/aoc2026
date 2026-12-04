import { chunks } from "@/array.ts";

const input = Deno.readTextFileSync("input").trim().split("\n");

let total = 0;

for (const line of input) {
    loop: for (let i = 1; i <= line.length; i++) {
        const cs = [...chunks(line, i)];
        for (let j = 0; j < i; j++) {
            const count = cs.filter((c) => c[j] !== "?").length;
            const char = cs.find((c) => c[j] !== "?")?.[j];
            if (
                !(count === 0 || count === 1 ||
                    cs.every((c) => c[j] === char || c[j] === undefined || c[j] === "?"))
            ) continue loop;
        }
        total += i;
        break;
    }
}

console.log(total);
