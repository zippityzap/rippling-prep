// TODO: Implement the Music Player / Analytics System

class MusicAnalytics {
  constructor() {
    // Initialize your data structures here
  }

  addSong(songTitle) {
    // TODO: Implement this method
    // Should return an auto-incrementing songId
    return 0;
  }

  playSong(songId, userId) {
    // TODO: Implement this method
  }

  printMostPlayedSongs() {
    // TODO: Implement this method
    // Should return an array of song titles sorted by:
    // 1. Number of unique users (descending)
    // 2. Song title lexicographically (ascending) for ties
    return [];
  }

  getLastThreeSongs(userId) {
    // TODO: Implement this method (follow-up)
    // Should return array of last 3 unique songs played by user
    return [];
  }

  getLastKSongs(userId, k) {
    // TODO: Implement this method (follow-up)
    // Should return array of last k unique songs played by user
    return [];
  }
}

module.exports = MusicAnalytics;

