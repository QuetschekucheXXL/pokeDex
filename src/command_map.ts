import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
    const response = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    for (let location of response.results) {
        console.log(location.name);
    }
    state.nextLocationsURL = response.next ?? undefined;
    state.previousLocationsURL = response.previous ?? undefined;
};