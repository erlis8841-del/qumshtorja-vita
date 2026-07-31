/**
 * Qumshtorja Vita — Storage Manager
 * Handles localStorage for game scores, leaderboard, settings
 */

const Storage = {
  KEYS: {
    SCORES: 'vita_leaderboard',
    BEST_SCORE: 'vita_best_score',
    BEST_ACCURACY: 'vita_best_accuracy',
    GAMES_PLAYED: 'vita_games_played',
    ACHIEVEMENTS: 'vita_achievements',
    SETTINGS: 'vita_settings',
    PLAYER_NAME: 'vita_player_name',
    REWARD_POINTS: 'vita_reward_points',
    ACTIVE_DISCOUNT: 'vita_active_discount',
  },

  /** Get all leaderboard entries sorted by score desc */
  getLeaderboard() {
    try {
      const raw = localStorage.getItem(this.KEYS.SCORES);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  },

  /** Add a new score to leaderboard (keeps top 50) */
  addScore(name, score, accuracy, date = new Date().toISOString()) {
    const entries = this.getLeaderboard();
    entries.push({
      name: name || 'Anonymous',
      score,
      accuracy,
      date
    });
    entries.sort((a, b) => b.score - a.score);
    const topScores = entries.slice(0, 50);
    localStorage.setItem(this.KEYS.SCORES, JSON.stringify(topScores));
    return topScores;
  },

  /** Clear all leaderboard data */
  clearLeaderboard() {
    localStorage.removeItem(this.KEYS.SCORES);
  },

  /** Get best score */
  getBestScore() {
    return parseInt(localStorage.getItem(this.KEYS.BEST_SCORE) || '0');
  },

  /** Save best score if new score is higher */
  saveBestScore(score) {
    const current = this.getBestScore();
    if (score > current) {
      localStorage.setItem(this.KEYS.BEST_SCORE, score.toString());
      return true;
    }
    return false;
  },

  /** Get best accuracy */
  getBestAccuracy() {
    return parseInt(localStorage.getItem(this.KEYS.BEST_ACCURACY) || '0');
  },

  /** Save best accuracy */
  saveBestAccuracy(accuracy) {
    const current = this.getBestAccuracy();
    if (accuracy > current) {
      localStorage.setItem(this.KEYS.BEST_ACCURACY, accuracy.toString());
      return true;
    }
    return false;
  },

  /** Get games played count */
  getGamesPlayed() {
    return parseInt(localStorage.getItem(this.KEYS.GAMES_PLAYED) || '0');
  },

  /** Increment games played */
  incrementGamesPlayed() {
    const count = this.getGamesPlayed() + 1;
    localStorage.setItem(this.KEYS.GAMES_PLAYED, count.toString());
    return count;
  },

  /** Get player name */
  getPlayerName() {
    return localStorage.getItem(this.KEYS.PLAYER_NAME) || '';
  },

  /** Save player name */
  savePlayerName(name) {
    localStorage.setItem(this.KEYS.PLAYER_NAME, name);
  },

  /** Game score is also the player's spendable Rewards Shop balance. */
  getRewardPoints() {
    return Math.max(0, parseInt(localStorage.getItem(this.KEYS.REWARD_POINTS) || '0', 10) || 0);
  },

  saveRewardPoints(points) {
    const safePoints = Math.max(0, Math.floor(Number(points) || 0));
    localStorage.setItem(this.KEYS.REWARD_POINTS, safePoints.toString());
    return safePoints;
  },

  spendRewardPoints(points) {
    const balance = this.getRewardPoints();
    if (points > balance) return false;
    this.saveRewardPoints(balance - points);
    return true;
  },

  getActiveDiscount() {
    try { return JSON.parse(localStorage.getItem(this.KEYS.ACTIVE_DISCOUNT) || 'null'); }
    catch { return null; }
  },

  saveActiveDiscount(discount) {
    localStorage.setItem(this.KEYS.ACTIVE_DISCOUNT, JSON.stringify(discount));
  },

  clearActiveDiscount() {
    localStorage.removeItem(this.KEYS.ACTIVE_DISCOUNT);
  },

  /** Get settings */
  getSettings() {
    try {
      const raw = localStorage.getItem(this.KEYS.SETTINGS);
      return raw ? JSON.parse(raw) : { soundEnabled: true, musicEnabled: true };
    } catch { return { soundEnabled: true, musicEnabled: true }; }
  },

  /** Save settings */
  saveSettings(settings) {
    localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
  },

  /** Get achievements */
  getAchievements() {
    try {
      const raw = localStorage.getItem(this.KEYS.ACHIEVEMENTS);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  },

  /** Unlock an achievement */
  unlockAchievement(name) {
    const achievements = this.getAchievements();
    if (!achievements.includes(name)) {
      achievements.push(name);
      localStorage.setItem(this.KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
      return true;
    }
    return false;
  },
};
