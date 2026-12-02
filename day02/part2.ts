const order = "rvbgyo".split("");
const input = Deno.readTextFileSync("input").trim().split("").sort((a, b) => order.indexOf(a) - order.indexOf(b));
const waypoints = "roygbv".split("");

let index = 0;
let total = 0;

for (const cmd of input) {
    const next = waypoints.indexOf(cmd);
    if (next > index) total += next - index;
    else total += waypoints.length - index + next;
    index = next;
}

console.log(total);
