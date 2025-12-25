import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
    const pokemonName = args[0];
    // dont need the API-Call const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
    // Checking whether the inspected pokemon is in the pokedex
    if (state.pokedex[pokemonName]) {
        console.log(`Name: ${state.pokedex[pokemonName].name}`);
        console.log(`Height: ${state.pokedex[pokemonName].height}`);
        console.log(`Weight: ${state.pokedex[pokemonName].weight}`);
        console.log("Stats:");
        for (let stat of state.pokedex[pokemonName].stats){
            console.log(`- ${stat.stat.name}: ${stat.base_stat}`);
        }
        console.log("Types:");
        for (let type of state.pokedex[pokemonName].types) {
            console.log(`- ${type.type.name}`);
        }
    } else {
        console.log("you have not caught that pokemon");
    }
};