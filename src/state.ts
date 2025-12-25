import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readlineInterface: Interface;
    commandsRegistry: Record<string, CLICommand>;
    pokeAPI: PokeAPI,
    nextLocationsURL: string | undefined,
    previousLocationsURL: string | undefined,
    pokedex: Record<string, Pokemon>,
};

export function initState(): State {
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