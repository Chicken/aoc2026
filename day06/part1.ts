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

const corners = graph.entries().filter(([_k, v]) => v.length === 2).toArray().map((v) => v[0]);

function getDistances(start: number) {
    const dist = new Map<number, number>();
    const queue: [number, number][] = [[start, 0]];
    while (queue.length) {
        const [cur, d] = queue.shift()!;
        if (dist.has(cur)) continue;
        dist.set(cur, d);
        for (const n of graph.get(cur)!) queue.push([n, d + 1]);
    }
    return dist;
}

const distances = corners.map((s) => getDistances(s));
for (const n of graph.keys()) {
    const ref = distances.at(0)?.get(n)!;
    if (distances.every((ds) => ds.get(n) === ref)) console.log(n);
}
