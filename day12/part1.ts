import { Cell } from "@/Cell.ts";
import { memoize } from "@/function.ts";
import { Grid } from "@/Grid.ts";
import { CellMap } from "@/Map.ts";
import { Queue } from "@/Queue.ts";
import { CellSet } from "@/Set.ts";

const input = new Map(
    Deno.readTextFileSync("input").trim().split("Room ").slice(1).map((b) => {
        const [n, r, m] = b.trim().split("\n\n");
        return [n[1], {
            recursive: new Grid(r.trim()),
            mundane: new Grid(m.trim()),
        }];
    }),
);

const getDist = memoize((roomName: string, roomDepth: number, roomStart: Cell, roomEnd: Cell) => {
    const room = input.get(roomName)!;
    const endpoints = new CellMap([
        [Cell.UP, Array(room.recursive.width).fill(0).map((_, i) => new Cell(0, i))],
        [Cell.LEFT, Array(room.recursive.height).fill(0).map((_, i) => new Cell(i, 0))],
        [Cell.RIGHT, Array(room.recursive.height).fill(0).map((_, i) => new Cell(i, room.recursive.width - 1))],
        [Cell.DOWN, Array(room.recursive.width).fill(0).map((_, i) => new Cell(room.recursive.height - 1, i))],
    ]);
    const starts = endpoints.get(roomStart)!;
    const ends = endpoints.get(roomEnd)!;
    let min = Infinity;
    for (const start of starts) {
        if (roomDepth === 0 && room.mundane.get(start) === "#") continue;
        const q = new Queue<[Cell, Cell, number]>();
        const s = new CellSet();
        q.enqueue([start, roomStart, 0]);
        s.add(start);
        bfs: while (q.notEmpty()) {
            const [c, p, d] = q.dequeue()!;
            for (const n of room.recursive.neighbours(c)) {
                if (s.has(n)) continue;
                const dir = n.sub(c);
                if (roomDepth === 0 && room.mundane.get(n) === "#") continue;
                const ad = roomDepth === 0 ? 0 : getDist(room.recursive.get(c)!, roomDepth - 1, p, dir);
                if (ad == null) continue;
                if (ends.some((e) => n.equals(e))) {
                    const ed = roomDepth === 0
                        ? 0
                        : getDist(room.recursive.get(n)!, roomDepth - 1, dir.negate(), roomEnd);
                    if (ed != null) {
                        min = Math.min(min, d + ad + ed + 1);
                        break bfs;
                    }
                }
                s.add(n);
                q.enqueue([n, dir.negate(), d + ad + 1]);
            }
            q.sort((a, b) => a[2] - b[2]);
        }
    }
    if (min !== Infinity) return min;
});

console.log(getDist("T", 9, Cell.LEFT, Cell.RIGHT));
