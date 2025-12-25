import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    const pokemonName = args[0];
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
    // Getting the base experience to determine the catching probability
    const baseExperience = pokemon.base_experience;
    let catchDifficulty: number;
    if (baseExperience < 100) {
        catchDifficulty = 0.33;
    } else if (baseExperience >= 100 && baseExperience < 200) {
        catchDifficulty = 0.66;
    } else {
        catchDifficulty = 0.8;
    }
    // Getting the number to compare against the catchDifficulty
    const catchTrial = Math.random();

    if (catchDifficulty <= catchTrial) {
        console.log(`${pokemonName} was caught!`);
        console.log("You may now inspect it with the inspect command.");
        // adding to the pokedex
        state.pokedex[pokemon.name] = pokemon;
    } else {
        console.log(`${pokemonName} escaped!`);
    }

};