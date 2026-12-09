import { Cell } from "@/Cell.ts";
import { Grid } from "@/Grid.ts";

type Symbol = "|" | "-" | "F" | "7" | "L" | "J" | "#" | ".";

const input = new Grid<Symbol>(Deno.readTextFileSync("input").trim() as any);

const dirs = {
    "|": [Cell.UP, Cell.DOWN],
    "-": [Cell.LEFT, Cell.RIGHT],
    "F": [Cell.RIGHT, Cell.DOWN],
    "7": [Cell.LEFT, Cell.DOWN],
    "L": [Cell.RIGHT, Cell.UP],
    "J": [Cell.LEFT, Cell.UP],
} as const;

const values = {
    "|": 2,
    "-": 3,
    "F": 5,
    "7": 7,
    "L": 11,
    "J": 13,
} as const;

while (true) {
    let changes = false;
    for (const [cell, value] of input) {
        if (value !== ".") continue;
        let neighbours = input
            .neighbours(cell)
            .map((c) => [c, input.get(c)!] as const)
            .filter(([c, v]) => {
                if (v === "#") return false;
                if (v === ".") return true;
                return dirs[v].some((d) => c.add(d).equals(cell));
            });
        if (neighbours.filter(([, v]) => v !== ".").length === 2) {
            neighbours = neighbours.filter(([, v]) => v !== ".");
        }
        if (neighbours.length === 2) {
            const symbol = Object.entries(dirs).find(([_, ds]) =>
                ds.every((d) => neighbours.some(([n]) => cell.add(d).equals(n)))
            );
            if (symbol) {
                input.set(cell, symbol[0] as Symbol);
                changes = true;
            }
        }
    }
    if (!changes) break;
}

let total = 0;
for (const [cell, value] of input) {
    if (value !== "#" && value !== ".") total += values[value] * (1 + cell.r + cell.c * 1000);
}

console.log(total);
