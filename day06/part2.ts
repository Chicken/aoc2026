import { Cell } from "@/Cell.ts";
import { Grid } from "@/Grid.ts";
import assert from "node:assert";

const input = Deno.readTextFileSync("input").trim().split("\n").map(
    (l) => [Number(l.split("-")[0]), l.split("-")[1].split(",").map(Number)] as const,
);

const graph = new Map<number, number[]>();

for (const [a, bs] of input) {
    const exsa = graph.get(a);
    graph.set(a, exsa ? [...exsa, ...bs] : bs);
    for (const b of bs) {
        const exsb = graph.get(b);
        graph.set(b, exsb ? [...exsb, a] : [a]);
    }
}

const start = graph.entries().filter(([_k, v]) => v.length === 2).toArray()[0][0];
const grid = new Grid<number>(Math.sqrt(graph.size), Math.sqrt(graph.size));
const seen = new Set();

// first form the edges
const queue = [start];
let loc = new Cell(0, 0);
const dirs = [Cell.RIGHT, Cell.DOWN, Cell.LEFT, Cell.UP];
while (true) {
    const c = queue.shift()!;
    if (seen.has(c)) continue;
    seen.add(c);
    grid.set(loc, c);
    const candidate = graph.get(c)!.find((c2) => !seen.has(c2) && graph.get(c2)!.length < 4);
    if (!candidate) break;
    queue.push(candidate);
    loc = loc.add(dirs[0]);
    if (graph.get(candidate)!.length === 2) dirs.shift();
}

// then the rest
for (const [pos, v] of grid) {
    if (!v) {
        const cand = grid.neighbours(pos).map((n) => grid.get(n)).filter((n) => n != null).map((n) =>
            new Set(graph.get(n)!.filter((n2) => !seen.has(n2)))
        ).reduce((a, c) => a != null ? a.intersection(c) : c, null!).values().toArray();
        assert(cand.length === 1, "wtf");
        const n = cand.at(0)!;
        seen.add(n);
        grid.set(pos, n);
    }
}

const targets = [
    [1, new Cell([47, 30])],
    [2, new Cell([29, 59])],
    [3, new Cell([56, 35])],
] as const;

for (const orientation of grid.allOrientations()) {
    const loc1 = orientation.indexOf(1)!;
    const delta = targets[0][1].sub(loc1);
    if (targets.every(([v, n]) => orientation.indexOf(v)!.add(delta).equals(n))) {
        console.log(orientation.indexOf(2026)?.add(delta).toString());
    }
}
