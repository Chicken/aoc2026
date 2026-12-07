import { Point2D } from "@/Point.ts";

type Instruction = {
    type: "at" | "from";
    locs: string[];
    coord: Point2D;
} | {
    type: "between";
    locs: string[];
};

const input: Instruction[] = Deno
    .readTextFileSync("input").trim().split("\n").map((l) => {
        const [loc, ...rest] = l.split(" ");
        if (rest.includes("at")) {
            return {
                type: "at",
                locs: [loc],
                coord: new Point2D(rest[2].split(",").map(Number) as [number, number]),
            };
        }
        if (rest.includes("from")) {
            return {
                type: "from",
                locs: [loc, rest[3]],
                coord: new Point2D(rest[1].split(",").map(Number) as [number, number]),
            };
        }
        if (rest.includes("between")) {
            return {
                type: "between",
                locs: [loc, rest[2], rest[4]],
            };
        }
        throw new Error("unreachable");
    });

const seen = new Map();

while (true) {
    let changes = false;
    for (const inst of input) {
        if (!seen.has(inst.locs[0])) {
            if (inst.type === "at") {
                seen.set(inst.locs[0], inst.coord);
                changes = true;
            } else if (inst.type === "from") {
                if (seen.has(inst.locs[1])) {
                    const refCell = seen.get(inst.locs[1]);
                    const cell = refCell.add(inst.coord);
                    seen.set(inst.locs[0], cell);
                    changes = true;
                }
            } else {
                if (seen.has(inst.locs[1]) && seen.has(inst.locs[2])) {
                    const ac = seen.get(inst.locs[1]);
                    const bc = seen.get(inst.locs[2]);
                    const delta = bc.sub(ac);
                    const cell = ac.add(delta.div(2));
                    seen.set(inst.locs[0], cell);
                    changes = true;
                }
            }
        }
    }
    if (!changes) break;
}

console.log(seen.get("SHOVEL")?.toString());
