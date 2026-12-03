import { Cell } from "@/Cell.ts";
import { Grid } from "@/Grid.ts";

const input = new Grid(Deno.readTextFileSync("input").trim());

let total = 0;
for (const [cell, value] of input) {
    if (value !== "#") continue;
    let corner = cell;
    while (input.has(corner = corner.downRight())) {
        if (
            input.get(corner) === "#" &&
            input.get(new Cell(cell.r, corner.c)) === "#" &&
            input.get(new Cell(corner.r, cell.c)) === "#"
        ) total++;
    }
}

console.log(total);
