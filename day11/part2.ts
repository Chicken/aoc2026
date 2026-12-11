import { Range } from "@/Range.ts";
import { ints } from "@/string.ts";

type Inst = {
    neg: boolean;
    val: number;
} | {
    neg: boolean;
    val: number;
    cond: "lt" | "gt";
    comp: number;
};

const input: Inst[] = Deno.readTextFileSync("input").trim().split("\n").map((l) => {
    const [calc, cond] = l.slice(6).split(" if ");
    return {
        neg: !calc.startsWith("acc"),
        val: ints(calc)[0]!,
        ...(cond
            ? {
                cond: cond.includes(">") ? "gt" : "lt",
                comp: ints(cond)[0]!,
            }
            : undefined),
    };
});

let ranges: [Range, number][] = [[new Range(-Infinity, Infinity), 1]];

for (const line of input) {
    const apply = (r: Range) =>
        line.neg ? new Range(line.val - r.end, line.val - r.start) : new Range(r.start + line.val, r.end + line.val);

    if (!("cond" in line)) {
        ranges = ranges.map(([r, c]) => [apply(r), c]);
        continue;
    }

    ranges = ranges.flatMap(([r, c]) =>
        (r.has(line.comp)
            ? line.cond === "lt"
                ? [
                    [apply(new Range(r.start, line.comp - 1)), c],
                    [new Range(line.comp, r.end), c],
                ]
                : [
                    [new Range(r.start, line.comp), c],
                    [apply(new Range(line.comp + 1, r.end)), c],
                ]
            : (
                (line.cond === "lt" ? r.end < line.comp : r.start > line.comp) ? [[apply(r), c]] : [[r, c]]
            )) as [Range, number][]
    );

    const merged: [Range, number][] = [];
    while (ranges.length > 0) {
        const [r, c] = ranges.pop()!;
        const i = ranges.findIndex((o) => o[0].intersects(r));
        if (i === -1) {
            merged.push([r, c]);
            continue;
        }
        const [or, oc] = ranges.splice(i, 1)[0]!;
        const m = r.intersection(or)!;
        ranges.push([m, c + oc]);
        for (const a of r.remove(m)) if (a.size > 0) ranges.push([a, c]);
        for (const b of or.remove(m)) if (b.size > 0) ranges.push([b, oc]);
    }
    ranges = merged;
}

console.log(ranges.filter((r) => r[0].has(2026)).reduce((a, r) => a + r[1], 0));
