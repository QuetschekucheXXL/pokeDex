import { exit } from "node:process";
export async function commandExit(state) {
    console.log("Closing the Pokedex... Goodbye!");
    state.readlineInterface.close();
    exit(0);
}
;
