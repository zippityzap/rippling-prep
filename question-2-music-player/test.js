const MusicAnalytics = require('./solution');

// Test runner
function runTests() {
  let passed = 0;
  let failed = 0;

  function test(name, fn) {
    try {
      fn();
      console.log(`✓ ${name}`);
      passed++;
    } catch (error) {
      console.error(`✗ ${name}`);
      console.error(`  Error: ${error.message}`);
      failed++;
    }
  }

  function assertEqual(actual, expected, message) {
    const actualStr = JSON.stringify(actual);
    const expectedStr = JSON.stringify(expected);
    if (actualStr !== expectedStr) {
      throw new Error(`${message || 'Assertion failed'}: expected ${expectedStr}, got ${actualStr}`);
    }
  }

  console.log('Running tests for Music Player / Analytics System\n');

  // Test 1: Basic addSong and playSong
  test('Basic addSong returns incrementing IDs', () => {
    const system = new MusicAnalytics();
    const id1 = system.addSong('Song 1');
    const id2 = system.addSong('Song 2');
    assertEqual(id1, 1);
    assertEqual(id2, 2);
  });

  // Test 2: Single user, single song
  test('Single user single song', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    system.playSong(song1, 1);
    const result = system.printMostPlayedSongs();
    assertEqual(result, ['Song A']);
  });

  // Test 3: Multiple users, same song
  test('Multiple users same song', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    system.playSong(song1, 1);
    system.playSong(song1, 2);
    system.playSong(song1, 3);
    const result = system.printMostPlayedSongs();
    assertEqual(result, ['Song A']);
  });

  // Test 4: Same user plays multiple songs
  test('Same user multiple songs', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    const song2 = system.addSong('Song B');
    system.playSong(song1, 1);
    system.playSong(song2, 1);
    const result = system.printMostPlayedSongs();
    // Both have 1 unique user, sort by title
    assertEqual(result, ['Song A', 'Song B']);
  });

  // Test 5: Lexicographic sorting for ties
  test('Lexicographic sorting for ties', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Zebra');
    const song2 = system.addSong('Apple');
    const song3 = system.addSong('Banana');
    system.playSong(song1, 1);
    system.playSong(song2, 1);
    system.playSong(song3, 1);
    const result = system.printMostPlayedSongs();
    assertEqual(result, ['Apple', 'Banana', 'Zebra']);
  });

  // Test 6: Different unique user counts
  test('Different unique user counts', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    const song2 = system.addSong('Song B');
    system.playSong(song1, 1);
    system.playSong(song1, 2);
    system.playSong(song2, 1);
    const result = system.printMostPlayedSongs();
    // song1: 2 users, song2: 1 user
    assertEqual(result, ['Song A', 'Song B']);
  });

  // Test 7: Complex scenario
  test('Complex scenario', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Bohemian Rhapsody');
    const song2 = system.addSong('Stairway to Heaven');
    const song3 = system.addSong('Hotel California');
    
    system.playSong(song1, 1);
    system.playSong(song1, 2);
    system.playSong(song2, 1);
    system.playSong(song2, 2);
    system.playSong(song3, 1);
    
    const result = system.printMostPlayedSongs();
    // song1: 2 users, song2: 2 users, song3: 1 user
    // For ties: 'Bohemian Rhapsody' < 'Stairway to Heaven'
    assertEqual(result, ['Bohemian Rhapsody', 'Stairway to Heaven', 'Hotel California']);
  });

  // Test 8: getLastThreeSongs - basic
  test('getLastThreeSongs - basic', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    const song2 = system.addSong('Song B');
    const song3 = system.addSong('Song C');
    
    system.playSong(song1, 1);
    system.playSong(song2, 1);
    system.playSong(song3, 1);
    
    const result = system.getLastThreeSongs(1);
    assertEqual(result, ['Song C', 'Song B', 'Song A']);
  });

  // Test 9: getLastThreeSongs - with duplicates
  test('getLastThreeSongs - with duplicates', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    const song2 = system.addSong('Song B');
    const song3 = system.addSong('Song C');
    const song4 = system.addSong('Song D');
    
    system.playSong(song1, 1);
    system.playSong(song2, 1);
    system.playSong(song3, 1);
    system.playSong(song4, 1);
    system.playSong(song2, 1);  // Duplicate
    
    const result = system.getLastThreeSongs(1);
    // Most recent unique: Song B (most recent), Song D, Song C
    assertEqual(result, ['Song B', 'Song D', 'Song C']);
  });

  // Test 10: getLastThreeSongs - fewer than 3
  test('getLastThreeSongs - fewer than 3', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    const song2 = system.addSong('Song B');
    
    system.playSong(song1, 1);
    system.playSong(song2, 1);
    
    const result = system.getLastThreeSongs(1);
    assertEqual(result, ['Song B', 'Song A']);
  });

  // Test 11: getLastKSongs - general
  test('getLastKSongs - general', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    const song2 = system.addSong('Song B');
    const song3 = system.addSong('Song C');
    const song4 = system.addSong('Song D');
    const song5 = system.addSong('Song E');
    
    system.playSong(song1, 1);
    system.playSong(song2, 1);
    system.playSong(song3, 1);
    system.playSong(song4, 1);
    system.playSong(song5, 1);
    
    const result = system.getLastKSongs(1, 3);
    assertEqual(result, ['Song E', 'Song D', 'Song C']);
  });

  // Test 12: getLastKSongs - k larger than available
  test('getLastKSongs - k larger than available', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    const song2 = system.addSong('Song B');
    
    system.playSong(song1, 1);
    system.playSong(song2, 1);
    
    const result = system.getLastKSongs(1, 5);
    assertEqual(result, ['Song B', 'Song A']);
  });

  // Test 13: Multiple users, last songs
  test('Multiple users last songs', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    const song2 = system.addSong('Song B');
    const song3 = system.addSong('Song C');
    
    system.playSong(song1, 1);
    system.playSong(song2, 1);
    system.playSong(song3, 1);
    
    system.playSong(song1, 2);
    system.playSong(song2, 2);
    
    const user1Last = system.getLastThreeSongs(1);
    const user2Last = system.getLastThreeSongs(2);
    
    assertEqual(user1Last, ['Song C', 'Song B', 'Song A']);
    assertEqual(user2Last, ['Song B', 'Song A']);
  });

  // Test 14: No songs played
  test('No songs played', () => {
    const system = new MusicAnalytics();
    const result = system.printMostPlayedSongs();
    assertEqual(result, []);
    const lastSongs = system.getLastThreeSongs(1);
    assertEqual(lastSongs, []);
  });

  // Test 15: Same song played multiple times by same user
  test('Same song multiple times same user', () => {
    const system = new MusicAnalytics();
    const song1 = system.addSong('Song A');
    system.playSong(song1, 1);
    system.playSong(song1, 1);
    system.playSong(song1, 1);
    
    const result = system.printMostPlayedSongs();
    assertEqual(result, ['Song A']);
    
    const lastSongs = system.getLastThreeSongs(1);
    assertEqual(lastSongs, ['Song A']);  // Only one unique song
  });

  console.log(`\nTests completed: ${passed} passed, ${failed} failed`);
  return failed === 0;
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = { runTests };

