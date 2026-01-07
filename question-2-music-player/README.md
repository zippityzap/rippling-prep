# Music Player / Analytics System

## Problem Description

Design an in-memory music analytics system that tracks song plays and provides analytics.

## Requirements

Implement the following APIs:

### Base Problem

- `addSong(songTitle)` → returns `songId`
  - Adds a new song to the system
  - Returns an auto-incrementing song ID (starting from 1)
  - Song titles are strings

- `playSong(songId, userId)`
  - Records that a user played a song
  - `songId` and `userId` are integers
  - Multiple plays by the same user count as one unique play for analytics

- `printMostPlayedSongs()`
  - Prints songs in descending order of **number of unique users** who played them
  - If two songs have the same count, sort lexicographically by song title (ascending)
  - Returns an array of song titles (or prints them)

### Follow-ups

- `getLastThreeSongs(userId)`
  - Returns the last 3 **unique** songs played by a user
  - Returns an array of song titles
  - If the user has played fewer than 3 songs, return all songs they've played
  - Maintain order: most recent first

- `getLastKSongs(userId, k)`
  - Generalization of `getLastThreeSongs`
  - Returns the last k unique songs played by a user
  - Returns an array of song titles

## Constraints

- Song IDs are positive integers (auto-incrementing)
- User IDs are positive integers
- Song titles are non-empty strings
- Handle invalid song IDs gracefully (return empty array or throw error)
- Optimize for frequent `playSong` calls

## Examples

### Example 1: Basic Usage

```javascript
const system = new MusicAnalytics();

const song1 = system.addSong('Bohemian Rhapsody');
const song2 = system.addSong('Stairway to Heaven');
const song3 = system.addSong('Hotel California');

system.playSong(song1, 1);
system.playSong(song2, 1);
system.playSong(song3, 1);
system.playSong(song1, 2);
system.playSong(song2, 2);

// song1: 2 unique users, song2: 2 unique users, song3: 1 unique user
// For same count, sort by title: song1 comes before song2
const result = system.printMostPlayedSongs();
// Expected: ['Bohemian Rhapsody', 'Stairway to Heaven', 'Hotel California']
```

### Example 2: Last Three Songs

```javascript
const system = new MusicAnalytics();

const song1 = system.addSong('Song A');
const song2 = system.addSong('Song B');
const song3 = system.addSong('Song C');
const song4 = system.addSong('Song D');

system.playSong(song1, 1);
system.playSong(song2, 1);
system.playSong(song3, 1);
system.playSong(song4, 1);
system.playSong(song2, 1);  // Duplicate, should not appear twice

const lastThree = system.getLastThreeSongs(1);
// Expected: ['Song B', 'Song D', 'Song C']
// Note: Song B is most recent unique song, then D, then C
```

### Example 3: Lexicographic Sorting

```javascript
const system = new MusicAnalytics();

const song1 = system.addSong('Zebra');
const song2 = system.addSong('Apple');
const song3 = system.addSong('Banana');

system.playSong(song1, 1);
system.playSong(song2, 1);
system.playSong(song3, 1);

// All have 1 unique user, so sort by title
const result = system.printMostPlayedSongs();
// Expected: ['Apple', 'Banana', 'Zebra']
```

## Implementation Notes

- Track unique users per song efficiently
- Maintain play history per user for last K songs
- Handle edge cases: invalid song IDs, users with no plays, etc.
- Consider time complexity for frequent operations

## Solution Template

Your solution should be in `solution.js` and export a class or function that implements the above methods.

