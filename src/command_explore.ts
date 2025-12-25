import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    const locationName = args[0];
    const response = await state.pokeAPI.fetchLocation(locationName);
    console.log(`Exploring ${locationName}...`);
    console.log("Found Pokemon:")
    for (let encounter of response.pokemon_encounters) {
        console.log(`- ${encounter.pokemon.name}`);
    }
};