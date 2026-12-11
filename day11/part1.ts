const input = Deno.readTextFileSync("input").trim();

eval(
    "let acc = 2026\n" +
        input.replace(/.+if.+/g, (l) => l.split(" if ")[1] + " ? " + l.split(" if ")[0] + ": null") +
        "\nconsole.log(acc)",
);
