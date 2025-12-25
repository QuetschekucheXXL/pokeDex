import { State } from "./state.js";

export async function commandPokedex(state: State, ...args: string[]): Promise<void> {
    console.log("Your Pokedex:")
    if (Object.keys(state.pokedex).length !== 0){
        for (const key in state.pokedex){
            console.log(`- ${key}`);
        }
    } else {
        console.log("You don't have any Pokemons yet!")
    }
};