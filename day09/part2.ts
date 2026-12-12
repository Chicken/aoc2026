import { Cell } from "@/Cell.ts";
import { Grid } from "@/Grid.ts";
import { red } from "jsr:@std/fmt/colors";
type Symbol = "|" | "-" | "F" | "7" | "L" | "J" | "#" | ".";

const input = new Grid<Symbol>(Deno.readTextFileSync("input").trim() as any);

let freeCells = 0;
for (const [_, v] of input) if (v !== "#") freeCells++;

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

// i aint cleaning this up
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
        const drs = neighbours.filter(([, v]) => v !== ".");
        if (drs.length === 2) neighbours = drs;
        if (neighbours.length === 2) {
            const symbol = Object.entries(dirs).find(([_, ds]) =>
                ds.every((d) => neighbours.some(([n]) => cell.add(d).equals(n)))
            )!;
            input.set(cell, symbol[0] as Symbol);
            changes = true;
        } else if (drs.length === 1) {
            const conn = drs[0][0];
            const good: Cell[] = [];
            for (const [choice] of neighbours) {
                if (choice.equals(conn)) continue;
                const symbol = Object.entries(dirs).find(([_, ds]) =>
                    ds.every((d) => choice.equals(cell.add(d)) || conn.equals(cell.add(d)))
                )!;
                input.set(cell, symbol[0] as Symbol);
                const neighbours = input
                    .neighbours(choice)
                    .map((c) => [c, input.get(c)!] as const)
                    .filter(([c, v]) => {
                        if (v === "#" || v === ".") return false;
                        return dirs[v].some((d) => c.add(d).equals(choice));
                    });
                if (neighbours.length === 1) {
                    good.push(choice);
                    continue;
                } else if (neighbours.length === 2) {
                    const symbol = Object.entries(dirs).find(([_, ds]) =>
                        ds.every((d) => neighbours.some(([n]) => choice.add(d).equals(n)))
                    )!;
                    input.set(choice, symbol[0] as Symbol);
                } else continue;
                let ok = false;
                let p = choice;
                let f = choice;
                let l = 0;
                while (true) {
                    const temp = f;
                    f = f.add(dirs[input.get(f)! as Exclude<Symbol, "." | "#">].find((ds) => !ds.equals(p.sub(f)))!);
                    p = temp;
                    if (input.get(f) === ".") {
                        ok = true;
                        break;
                    }
                    l++;
                    if (f.equals(choice)) break;
                }
                if (l === freeCells || ok) good.push(choice);
                input.set(choice, ".");
            }
            input.set(cell, ".");
            if (good.length === 1) {
                const symbol = Object.entries(dirs).find(([_, ds]) =>
                    ds.every((d) => good[0].equals(cell.add(d)) || conn.equals(cell.add(d)))
                );
                if (symbol) {
                    input.set(cell, symbol[0] as Symbol);
                    changes = true;
                }
            }
        }
    }
    if (!changes) break;
}

let total = 0;
for (const [cell, value] of input) {
    if (value !== "#" && value !== ".") total += values[value] * (1 + cell.r + cell.c * 1000);
}

console.log(input.toString((v) => v === "." ? red(v) : v));
console.log(total);
