import { Cell } from "@/Cell.ts";
import { Grid } from "@/Grid.ts";
import { Queue } from "@/Queue.ts";
import { CellSet } from "@/Set.ts";
import { max } from "@/array.ts";

const input = Deno.readTextFileSync("input").trim().split("\n\n").map((b) => new Grid(b));

let total = 1;

for (const maze of input) {
    const ogRobots: Cell[] = [];
    const dists = new Grid<number>(maze.height, maze.width);
    for (const [cell, v] of maze) {
        if (v === "@") {
            ogRobots.push(cell);
            maze.set(cell, ".");
        }
        if (v !== "S") continue;
        const q = new Queue<[Cell, number]>();
        const s = new CellSet();
        q.enqueue([cell, 0]);
        s.add(cell);
        dists.set(cell, 0);
        while (q.notEmpty()) {
            const [c, d] = q.dequeue()!;
            for (const n of maze.neighbours(c)) {
                if (maze.get(n) !== "#" && !s.has(n)) {
                    s.add(n);
                    dists.set(n, d + 1);
                    q.enqueue([n, d + 1]);
                }
            }
        }
    }
    const h = (rs: Cell[]) => max(rs.map((r) => dists.get(r)!));
    const q: [Cell[], number][][] = [];
    const s = new Map([[String(ogRobots), 0]]);
    q[h(ogRobots)] = [[ogRobots, 0]];
    let b = h(ogRobots);
    main: while (b < q.length) {
        const st = q[b]?.pop();
        if (st == null) {
            b++;
            continue;
        }
        const [rs, d] = st;
        for (const n of Cell.DIRECTIONS) {
            const nr = rs.map((r) => maze.get(r.add(n)) !== "#" ? r.add(n) : r);
            if ((s.get(String(nr)) ?? Infinity) <= d + 1) continue;
            s.set(String(nr), d + 1);
            if (nr.every((r) => maze.get(r) === "S")) {
                total *= d + 1;
                break main;
            }
            const nb = d + 1 + h(nr);
            if (!q[nb]) q[nb] = [];
            q[nb].push([nr, d + 1]);
        }
    }
}

console.log(total);
