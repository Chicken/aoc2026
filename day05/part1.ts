import { sum } from "@/array.ts";

const input = Deno.readTextFileSync("input").trim().split(" ").map((v) => v.slice(1, -1));

function ev(buttons: string[]) {
    let total = 0;
    for (const button of buttons) {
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
    }
    return total;
}

const numbers = new Set<number>([0]);

for (let l = 1; l <= 3; l++) {
    for (let i = 0; i < input.length ** l; i++) {
        const buttons = [];
        let w = i;
        for (let p = 0; p < l; p++) {
            buttons.push(input[w % input.length]);
            w = Math.floor(w / input.length);
        }
        numbers.add(ev(buttons));
    }
}

console.log(sum([...numbers]));
