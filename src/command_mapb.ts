import { State } from "./state.js";

export async function commandMapB(state: State): Promise<void> {
    if (state.previousLocationsURL === undefined){
        console.log("You are on the first page");
        return;
    }
    const response = await state.pokeAPI.fetchLocations(state.previousLocationsURL);
    for (let location of response.results) {
        console.log(location.name);
    }
    state.nextLocationsURL = response.next ?? undefined;
    state.previousLocationsURL = response.previous ?? undefined;
};