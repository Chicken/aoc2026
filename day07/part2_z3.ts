import { Point2D } from "@/Point.ts";
import { createZ3 } from "@/z3.ts";
import { Arith, RatNum } from "z3-solver";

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

const Z3 = await createZ3();
const solver = new Z3.Solver();

const points = new Map<string, { x: Arith; y: Arith }>();

function pt(name: string) {
    if (!points.has(name)) {
        points.set(name, {
            // cant use int because there is like a single point with a decimal location
            x: Z3.Real.const(`${name}_x`),
            y: Z3.Real.const(`${name}_y`),
        });
    }
    return points.get(name)!;
}

for (const inst of input) {
    if (inst.type === "at") {
        const p = pt(inst.locs[0]);
        solver.add(p.x.eq(inst.coord.x), p.y.eq(inst.coord.y));
    } else if (inst.type === "from") {
        const p = pt(inst.locs[0]);
        const r = pt(inst.locs[1]);
        solver.add(p.x.eq(r.x.add(inst.coord.x)), p.y.eq(r.y.add(inst.coord.y)));
    } else {
        const p = pt(inst.locs[0]);
        const a = pt(inst.locs[1]);
        const b = pt(inst.locs[2]);
        solver.add(p.x.mul(2).eq(a.x.add(b.x)), p.y.mul(2).eq(a.y.add(b.y)));
    }
}

await solver.check();
const model = solver.model();
console.log((model.eval(pt("X").x) as RatNum).asNumber() + "," + (model.eval(pt("X").y) as RatNum).asNumber());
