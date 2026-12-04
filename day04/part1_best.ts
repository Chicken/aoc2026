const input = Deno.readTextFileSync("input").trim().split("\n");

let total = 0;

function matches(oInst: string, str: string) {
    const inst = oInst.split("");
    for (let i = 0; i < str.length; i++) {
        if (inst[i % inst.length] === "?" && str[i] !== "?") inst[i % inst.length] = str[i];
        if (inst[i % inst.length] !== str[i] && str[i] !== "?") return false;
    }
    return true;
}

for (const line of input) {
    for (let i = 1; i <= line.length; i++) {
        if (matches(line.slice(0, i), line)) {
            total += i;
            break;
        }
    }
}

console.log(total);
