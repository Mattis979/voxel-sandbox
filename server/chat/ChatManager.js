/**
 * Server-side chat management
 */

export class ChatManager {
  constructor() {
    this.messageHistory = [];
    this.maxHistory = 100;
  }

  onMessage(playerId, text) {
    const message = {
      playerId,
      text,
      timestamp: Date.now(),
    };
    this.messageHistory.push(message);
    if (this.messageHistory.length > this.maxHistory) {
      this.messageHistory.shift();
    }
    console.log(`💬 [${playerId}]: ${text}`);
  }

  getHistory(limit = 50) {
    return this.messageHistory.slice(-limit);
  }
}
