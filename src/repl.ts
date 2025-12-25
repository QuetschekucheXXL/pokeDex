import type { State } from "./state.js";

export function startREPL(state: State): void {
  state.readlineInterface.prompt();

  state.readlineInterface.on('line', async (line: string) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      state.readlineInterface.prompt();
      return;
    }

    const commands = state.commandsRegistry;

    try {
      if (words[0] in commands) {
        const command = commands[words[0] as keyof typeof commands];
        const args = words.slice(1);
        await command.callback(state, ...args);
      } else {
        console.log("Unknown command");
      }
    } catch (err) {
      console.log(err);
    }
      
    state.readlineInterface.prompt();
    });
  }

export function cleanInput(input: string): string[] {
  let clean = input.toLowerCase().trim().split(" ");
  return clean.filter((input) => input.length !== 0);
}
