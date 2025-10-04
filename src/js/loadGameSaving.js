import json from "./parser";
import read from "./reader";

export async function loadGameSaving() {
    try {
        const buffer = await read();
        const jsonString = await json(buffer);
        return JSON.parse(jsonString);
    } catch (error) {
        throw new Error(`Game loading failed: ${error.message}`);
    }
}