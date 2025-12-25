import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    cache;
    constructor(interval) {
        this.cache = new Cache(interval);
    }
    ;
    async fetchLocations(pageURL) {
        const fetchURL = pageURL ?? `${PokeAPI.baseURL}/location-area`;
        const cached = this.cache.get(fetchURL);
        if (cached) {
            return cached;
        }
        ;
        const locations = await fetch(fetchURL, {
            method: "GET",
            mode: "cors",
        });
        const locationsResponse = await locations.json();
        this.cache.add(fetchURL, locationsResponse);
        return locationsResponse;
    }
    async fetchLocation(locationName) {
        const fetchURL = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cached = this.cache.get(fetchURL);
        if (cached) {
            return cached;
        }
        const data = await fetch(fetchURL, {
            method: "GET",
            mode: "cors",
        });
        const location = await data.json();
        this.cache.add(fetchURL, location);
        return location;
    }
    async fetchPokemon(pokemonName) {
        const fetchURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        const cached = this.cache.get(fetchURL);
        if (cached) {
            return cached;
        }
        const data = await fetch(fetchURL, {
            method: "GET",
            mode: "cors",
        });
        const pokemon = await data.json();
        this.cache.add(fetchURL, pokemon);
        return pokemon;
    }
}
