const input = Deno.readTextFileSync("input").trim().split("\n");
const colors = "roygbv";

let total = 0;

function matches(inst: string, str: string) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] !== "?" && str[i] !== inst[i % inst.length]) return false;
    }
    return true;
}

for (const line of input) {
    loop: for (let l = 1; l <= line.length; l++) {
        for (let i = 0; i < 6 ** l; i++) {
            let w = i;
            let inst = "";
            for (let p = 0; p < l; p++) {
                inst += colors[w % 6];
                w = Math.floor(w / 6);
            }
            if (matches(inst, line)) {
                total += inst.length;
                break loop;
            }
        }
    }
}

console.log(total);
