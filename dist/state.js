import { createInterface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
export function initState() {
    const readlineInterface = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    const commandsRegistry = getCommands();
    const pokeAPI = new PokeAPI(10000);
    return {
        readlineInterface,
        commandsRegistry,
        pokeAPI,
        nextLocationsURL: undefined,
        previousLocationsURL: undefined,
        pokedex: {},
    };
}
