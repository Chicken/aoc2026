import { sum } from "@/array.ts";

const input = Deno.readTextFileSync("input").trim().split(" ").map((v) => v.slice(1, -1));

const seen = new Set([0]);

function ev(num: number, button: string) {
    let total = num;
    if (button === "oct") {
        total = parseInt(total.toString(8), 10);
    } else if (button === "bksp") {
        total = Math.floor(total / 10);
    } else if (button.startsWith("/")) {
        total = Math.floor(total / parseInt(button.slice(1), 10));
    } else if (button.startsWith("*")) {
        total = total * parseInt(button.slice(1), 10);
    } else if (button.includes("->")) {
        const [a, b] = button.split("->");
        total = parseInt(total.toString().replaceAll(a, b), 10);
    } else {
        total = total * 10 + parseInt(button, 10);
    }
    if (seen.has(total)) return;
    if (total >= 10000) return;
    seen.add(total);
    for (const btn2 of input) ev(total, btn2);
}

for (const btn of input) ev(0, btn);
console.log(sum([...seen]));
