import { init } from "z3-solver";

export async function createZ3() {
    const z3 = await init({
        locateFile: (file: string) => new URL(file, import.meta.resolve("z3-solver")).href,
    });
    return new z3.Context("main");
}
