/**
 * Qumshtorja Vita — Leaderboard
 * Renders top scores and leaderboard stats
 */

document.addEventListener('DOMContentLoaded', () => {
  renderLeaderboard();
  initLeaderboardButtons();
  renderLeaderboardStats();
});

function renderLeaderboard() {
  const body = document.getElementById('leaderboardBody');
  const empty = document.getElementById('leaderboardEmpty');
  if (!body) return;

  const scores = Storage.getLeaderboard();

  if (scores.length === 0) {
    body.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');

  body.innerHTML = scores.slice(0, 20).map((entry, index) => {
    const rank = index + 1;
    let rankClass = '';
    let rankDisplay = rank;
    if (rank === 1) { rankClass = 'rank-1'; rankDisplay = '🥇'; }
    else if (rank === 2) { rankClass = 'rank-2'; rankDisplay = '🥈'; }
    else if (rank === 3) { rankClass = 'rank-3'; rankDisplay = '🥉'; }

    const date = new Date(entry.date);
    const dateStr = date.toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });

    return `
      <tr>
        <td><span class="rank-badge ${rankClass}">${rankDisplay}</span></td>
        <td><strong>${escapeHtml(entry.name)}</strong></td>
        <td><strong style="color:var(--green)">${entry.score.toLocaleString()}</strong></td>
        <td>${entry.accuracy}%</td>
        <td>${dateStr}</td>
      </tr>
    `;
  }).join('');
}

function renderLeaderboardStats() {
  const container = document.getElementById('leaderboardStats');
  if (!container) return;

  const scores = Storage.getLeaderboard();
  const totalPlayers = scores.length;
  const topScore = scores.length > 0 ? scores[0].score : 0;
  const topPlayer = scores.length > 0 ? scores[0].name : '—';
  const avgAccuracy = scores.length > 0
    ? Math.round(scores.reduce((s, e) => s + e.accuracy, 0) / scores.length)
    : 0;

  container.innerHTML = `
    <div class="leaderboard-stat-card">
      <span class="stat-label">Total Players</span>
      <span class="stat-value">${totalPlayers}</span>
    </div>
    <div class="leaderboard-stat-card">
      <span class="stat-label">Top Score</span>
      <span class="stat-value">${topScore.toLocaleString()}</span>
    </div>
    <div class="leaderboard-stat-card">
      <span class="stat-label">Champion</span>
      <span class="stat-value" style="font-size:1rem">${escapeHtml(topPlayer)}</span>
    </div>
    <div class="leaderboard-stat-card">
      <span class="stat-label">Avg Accuracy</span>
      <span class="stat-value">${avgAccuracy}%</span>
    </div>
  `;
}

function initLeaderboardButtons() {
  const refreshBtn = document.getElementById('refreshLeaderboard');
  const clearBtn = document.getElementById('clearLeaderboard');

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      renderLeaderboard();
      renderLeaderboardStats();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear the leaderboard? This cannot be undone.')) {
        Storage.clearLeaderboard();
        renderLeaderboard();
        renderLeaderboardStats();
      }
    });
  }
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
