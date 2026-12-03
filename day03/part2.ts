import { Grid } from "@/Grid.ts";

const input = new Grid(Deno.readTextFileSync("input").trim());

let total = 0;
for (const [cell, value] of input) {
    if (value !== "#") continue;
    let i = 1;
    let wasInBounds = true;
    while (wasInBounds) {
        wasInBounds = false;
        for (let j = 0; j < i; j++) {
            const bottomLeft = cell.down(i - j).left(j);
            if (input.has(bottomLeft)) {
                wasInBounds = true;
                if (
                    input.get(bottomLeft) === "#" &&
                    input.get(cell.right(i - j).down(j)) === "#" &&
                    input.get(bottomLeft.right(i - j).down(j)) === "#"
                ) total++;
            }
        }
        i++;
    }
}

console.log(total);
