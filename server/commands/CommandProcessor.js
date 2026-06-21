/**
 * Server-side command processing
 */

export class CommandProcessor {
  constructor() {
    this.commands = new Map();
    this.registerDefaultCommands();
  }

  registerDefaultCommands() {
    this.register('help', (args, player) => {
      return 'Available commands: /help, /spawn, /msg, /tp, /clearchat';
    });

    this.register('spawn', (args, player) => {
      return `Teleporting ${player.name} to spawn...`;
    });

    this.register('msg', (args, player) => {
      if (args.length < 2) return 'Usage: /msg <player> <message>';
      return `Message sent to ${args[0]}`;
    });

    this.register('tp', (args, player) => {
      if (args.length < 1) return 'Usage: /tp <player>';
      return `Teleporting to ${args[0]}...`;
    });

    this.register('clearchat', (args, player) => {
      return 'Chat cleared';
    });
  }

  register(name, handler) {
    this.commands.set(name.toLowerCase(), handler);
  }

  execute(commandString, player) {
    const parts = commandString.trim().split(' ');
    const commandName = parts[0].substring(1).toLowerCase(); // Remove /
    const args = parts.slice(1);

    const handler = this.commands.get(commandName);
    if (!handler) {
      return `Unknown command: /${commandName}`;
    }

    return handler(args, player);
  }
}
