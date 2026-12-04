const input = Deno.readTextFileSync("input").trim().split("\n").join("");

function matches(oInst: string, str: string) {
    const inst = oInst.split("");
    for (let i = 0; i < str.length; i++) {
        if (inst[i % inst.length] === "?" && str[i] !== "?") inst[i % inst.length] = str[i];
        if (inst[i % inst.length] !== str[i] && str[i] !== "?") return false;
    }
    return true;
}

for (let i = 1; i <= input.length; i++) {
    if (matches(input.slice(0, i), input)) {
        console.log(i);
        break;
    }
}
