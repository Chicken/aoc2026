import { Grid } from "@/Grid.ts";
import { CellSet } from "@/Set.ts";

const input = new Grid(Deno.readTextFileSync("input").trim());
const cells = new CellSet();
for (const [cell, value] of input) {
    if (value === "#") cells.add(cell);
}
const cellList = [...cells];

let total = 0;

for (let i = 0; i < cellList.length; i++) {
    for (let j = i + 1; j < cellList.length; j++) {
        const a = cellList[i];
        const b = cellList[j];
        const delta = b.sub(a);
        const offset = delta.rotateLeft90();
        if (cells.has(a.add(offset)) && cells.has(b.add(offset))) total++;
    }
}

console.log(total / 2);
