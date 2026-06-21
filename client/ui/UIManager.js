/**
 * UI and HUD management
 */

export class UIManager {
  constructor(gameClient) {
    this.gameClient = gameClient;
    this.chatOpen = false;
    this.debugOpen = false;
  }

  initialize() {
    const chatInput = document.getElementById('chat-input');
    chatInput.addEventListener('keydown', (e) => this.onChatInput(e));

    // Hotbar click
    document.querySelectorAll('.hotbar-slot').forEach((slot) => {
      slot.addEventListener('click', (e) => this.selectSlot(parseInt(e.target.dataset.slot)));
    });
  }

  openChat() {
    this.chatOpen = true;
    const input = document.getElementById('chat-input');
    input.classList.add('active');
    input.focus();
  }

  closeChat() {
    this.chatOpen = false;
    const input = document.getElementById('chat-input');
    input.classList.remove('active');
    input.blur();
  }

  toggleDebug() {
    this.debugOpen = !this.debugOpen;
    const debug = document.getElementById('debug');
    debug.style.display = this.debugOpen ? 'block' : 'none';
  }

  onChatInput(event) {
    if (event.key === 'Enter') {
      const message = event.target.value.trim();
      if (message) {
        this.gameClient.onChatMessage(message);
        event.target.value = '';
      }
      this.closeChat();
    } else if (event.key === 'Escape') {
      this.closeChat();
    }
  }

  addChatMessage(playerName, message) {
    const messagesDiv = document.getElementById('chat-messages');
    const msgEl = document.createElement('div');
    msgEl.className = 'chat-message';
    msgEl.innerHTML = `<strong>${playerName}:</strong> ${this.escapeHtml(message)}`;
    messagesDiv.appendChild(msgEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  selectSlot(slot) {
    document.querySelectorAll('.hotbar-slot').forEach((s) => s.classList.remove('selected'));
    document.querySelector(`[data-slot="${slot}"]`).classList.add('selected');
    this.gameClient.player.selectedSlot = slot;
  }

  updateDebugInfo(info) {
    if (!this.debugOpen) return;
    document.getElementById('fps').textContent = info.fps;
    document.getElementById('position').textContent = `${info.position.x.toFixed(1)}, ${info.position.y.toFixed(1)}, ${info.position.z.toFixed(1)}`;
    document.getElementById('chunks').textContent = info.chunks;
    document.getElementById('players').textContent = info.players;
  }

  escapeHtml(text) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }
}
