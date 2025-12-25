import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapB } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export function getCommands() {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays the names of 20 location areas in the Pokemon world. Each subsequent call should display the next 20 locations, and so on.",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the names of 20 previous locations if available.",
            callback: commandMapB,
        },
        explore: {
            name: "explore",
            description: "Explores all Pokemon in a given location area.",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Used to capture Pokemons.",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspects a caught Pokemon and displays its properties.",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Lists all the pokemon currently caught.",
            callback: commandPokedex,
        },
    };
}
