export async function commandMap(state) {
    const response = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    for (let location of response.results) {
        console.log(location.name);
    }
    state.nextLocationsURL = response.next ?? undefined;
    state.previousLocationsURL = response.previous ?? undefined;
}
;
