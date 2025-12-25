import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  private cache: Cache;

  constructor(interval: number) {
    this.cache = new Cache(interval);
  };

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const fetchURL = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const cached = this.cache.get<ShallowLocations>(fetchURL);
    if (cached){
      return cached;
    };
    const locations = await fetch(fetchURL, {
        method: "GET",
        mode: "cors",
    });
    const locationsResponse = await locations.json();
    this.cache.add<ShallowLocations>(fetchURL, locationsResponse);
    return locationsResponse;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const fetchURL = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<Location>(fetchURL);
    if (cached) {
      return cached;
    }
    const data = await fetch(fetchURL, {
        method: "GET",
        mode: "cors",
    });
    const location = await data.json();
    this.cache.add<Location>(fetchURL, location);
    return location;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const fetchURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cached = this.cache.get<Pokemon>(fetchURL);
    if (cached) {
      return cached;
    }
    const data = await fetch(fetchURL, {
        method: "GET",
        mode: "cors",
    });
    const pokemon = await data.json();
    this.cache.add<Pokemon>(fetchURL, pokemon);
    return pokemon;
  }
}

export type ShallowLocation = {
  name: string,
  url: string,
};

export type ShallowLocations = {
  count: number,
  next: string | null,
  previous: string | null,
  results: ShallowLocation[],
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: any[]; 
  }[];
};

export type Pokemon = {
  name: string;
  height: number;
  weight: number;
  stats: {
    stat: {
      name: string;
      url: string;
    };
    effort: number;
    base_stat: number;
  }[];
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  base_experience: number;
};