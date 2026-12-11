import { Cell } from "@/Cell.ts";
import { Grid } from "@/Grid.ts";
import { Queue } from "@/Queue.ts";
import { CellSet } from "@/Set.ts";

const input = Deno.readTextFileSync("input").trim().split("\n\n").map((b) => new Grid(b));

let total = 1;

for (const maze of input) {
    let subtotal = 0;
    for (const [cell, v] of maze) {
        if (v !== "@") continue;
        const q = new Queue<[Cell, number]>();
        q.enqueue([cell, 0]);
        const s = new CellSet();
        s.add(cell);
        while (q.notEmpty()) {
            const [c, d] = q.dequeue()!;
            for (const n of maze.neighbours(c)) {
                const nv = maze.get(n);
                if (!s.has(n) && nv !== "#") {
                    s.add(n);
                    if (nv === "S") {
                        subtotal += d + 1;
                        break;
                    }
                    q.enqueue([n, d + 1]);
                }
            }
        }
    }
    total *= subtotal;
}

console.log(total);
