const fs = require('fs');
const path = require('path');

const WORDS = [
  { w: "apple", h: "A red or green fruit." }, { w: "book", h: "Pages with text." },
  { w: "cat", h: "Meows and purrs." }, { w: "dog", h: "A loyal pet." },
  { w: "egg", h: "Breakfast oval." }, { w: "fish", h: "Swims in water." },
  { w: "goat", h: "Eats grass, has horns." }, { w: "hat", h: "Worn on the head." },
  { w: "ice", h: "Frozen water." }, { w: "juice", h: "Fruit drink." },
  { w: "kite", h: "Flies in the wind." }, { w: "lion", h: "King of the jungle." },
  { w: "moon", h: "Shines at night." }, { w: "nest", h: "Bird's home." },
  { w: "owl", h: "Nocturnal bird." }, { w: "pig", h: "Oinks and likes mud." },
  { w: "queen", h: "Royal lady." }, { w: "rose", h: "Red flower with thorns." },
  { w: "sun", h: "Center of our system." }, { w: "tree", h: "Has leaves and branches." },
  { w: "umbrella", h: "Keeps rain off." }, { w: "van", h: "Large vehicle." },
  { w: "water", h: "Clear liquid." }, { w: "xray", h: "Sees bones." },
  { w: "yoyo", h: "Spinning toy." }, { w: "zebra", h: "Striped animal." },
  { w: "ant", h: "Tiny insect." }, { w: "bear", h: "Likes honey." },
  { w: "car", h: "Four wheels." }, { w: "duck", h: "Quacks." },
  { w: "eagle", h: "Bird of prey." }, { w: "frog", h: "Jumps, ribbits." },
  { w: "gold", h: "Precious yellow metal." }, { w: "horse", h: "Can be ridden." },
  { w: "iron", h: "Strong metal." }, { w: "jump", h: "Leap in the air." },
  { w: "king", h: "Royal ruler." }, { w: "lamp", h: "Provides light." },
  { w: "milk", h: "White drink from cows." }, { w: "nut", h: "Hard shell snack." },
  { w: "ocean", h: "Large body of salt water." }, { w: "pen", h: "Used for writing." },
  { w: "quiet", h: "Absence of sound." }, { w: "rain", h: "Water from the sky." },
  { w: "star", h: "Twinkles in the night." }, { w: "time", h: "Measured by clocks." },
  { w: "unit", h: "Single measurement." }, { w: "vase", h: "Holds flowers." },
  { w: "wind", h: "Moving air." }, { w: "yard", h: "Area outside house." },
  { w: "zone", h: "An area or region." }, { w: "boat", h: "Floats on water." },
  { w: "cave", h: "Dark hole in mountain." }, { w: "door", h: "Entry to a room." },
  { w: "fire", h: "Hot and burns." }, { w: "game", h: "Played for fun." },
  { w: "hand", h: "Has five fingers." }, { w: "idea", h: "A thought or plan." },
  { w: "joke", h: "Something funny." }, { w: "lock", h: "Needs a key." }
];

const PUZZLES = [
  { id: 'classic', name: 'Classic World', desc: 'Master the fundamentals.' },
  { id: 'hacker', name: 'Hacker World', desc: 'Decrypt and type fast.' },
  { id: 'mirror', name: 'Mirror World', desc: 'Reflect the lasers to win.' },
  { id: 'rune', name: 'Rune World', desc: 'Decipher ancient text.' },
  { id: 'visual', name: 'Visual World', desc: 'Match images perfectly.' },
  { id: 'math', name: 'Math World', desc: 'Calculate your way out.' },
  { id: 'physics', name: 'Physics World', desc: 'Balance the scales.' },
  { id: 'mechanical', name: 'Mechanical World', desc: 'Fix the gears.' },
  { id: 'spatial', name: 'Spatial World', desc: 'Navigate the grid.' },
  { id: 'time', name: 'Time World', desc: 'Beat the clock.' },
  { id: 'memory', name: 'Memory World', desc: 'Find the matching pairs.' },
  { id: 'lore', name: 'Lore World', desc: 'Extract info from texts.' },
  { id: 'meta', name: 'Meta World', desc: 'Think outside the box.' },
  { id: 'platformer', name: 'Platformer', desc: 'Jump over obstacles.' },
  { id: 'crafting', name: 'Crafting', desc: 'Combine the elements.' },
  { id: 'decision', name: 'Decision', desc: 'Make the right choices.' },
  { id: 'survival', name: 'Survival', desc: 'Stay alive under pressure.' },
  { id: 'lockpick', name: 'Thief World', desc: 'Pick the locks.' }
];

function generateLevels() {
  const worlds = [];

  // Helper for fake words
  const getFakes = (ans, count) => {
    const fakes = [];
    while(fakes.length < count) {
      const w = WORDS[Math.floor(Math.random() * WORDS.length)].w;
      if (w !== ans && !fakes.includes(w)) fakes.push(w);
    }
    return fakes;
  };

  const createLevelSettings = (puzzleId, wordObj, index, totalLevelsInWorld) => {
    const ans = wordObj.w;
    const hint = wordObj.h;
    const levelId = index + 1;
    
    let level = {
      id: levelId,
      type: puzzleId,
      word: ans,
      hints: [hint, `Length: ${ans.length} letters`, `Starts with '${ans.charAt(0)}'`],
      answer: ans
    };

    // Difficulty scaling
    const diffScale = index / (totalLevelsInWorld - 1 || 1); // 0.0 to 1.0 (easy to hard)

    // Add puzzle-specific properties based on type
    switch (puzzleId) {
      case 'classic': {
        const fakes = getFakes(ans, 3);
        level.options = [ans, ...fakes].sort(() => Math.random() - 0.5);
        break;
      }
      case 'hacker':
        level.difficultyParams = { speed: Math.floor(150 - (diffScale * 120)) };
        break;
      case 'mirror': {
        level.gridSize = 7;
        level.laserStart = { x: 0, y: 0, dir: 'right' };

        const TRACK_7 = [
          {x:1,y:0},{x:2,y:0},{x:3,y:0},{x:4,y:0},{x:5,y:0},
          {x:6,y:1},
          {x:5,y:2},{x:4,y:2},{x:3,y:2},{x:2,y:2},{x:1,y:2},
          {x:0,y:3},
          {x:1,y:4},{x:2,y:4},{x:3,y:4},{x:4,y:4},{x:5,y:4},
          {x:6,y:5},
          {x:5,y:6},{x:4,y:6},{x:3,y:6},{x:2,y:6},{x:1,y:6}
        ];

        level.targetData = ans.split('').map((char, idx) => ({
          x: TRACK_7[idx % TRACK_7.length].x, y: TRACK_7[idx % TRACK_7.length].y, char: char.toUpperCase()
        }));

        const ALL_MIRRORS = [
          { x: 6, y: 0, targetRotation: 0 },
          { x: 6, y: 2, targetRotation: 90 },
          { x: 0, y: 2, targetRotation: 90 },
          { x: 0, y: 4, targetRotation: 0 },
          { x: 6, y: 4, targetRotation: 0 },
          { x: 6, y: 6, targetRotation: 90 },
          { x: 0, y: 6, targetRotation: 90 },
          { x: 3, y: 3, targetRotation: 0 },
        ];

        const numMirrors = Math.floor(4 + diffScale * 4);
        level.mirrorData = ALL_MIRRORS.slice(0, numMirrors).map(m => {
          const offsets = [90, 180, 270];
          const randomAdd = offsets[Math.floor(Math.random() * offsets.length)];
          return { ...m, rotation: (m.targetRotation + randomAdd) % 360 };
        });
        break;
      }
      case 'time':
        level.difficultyParams = { speed: Math.floor(2000 - diffScale * 1200) };
        level.targetHits = Math.floor(1 + diffScale * 3);
        break;
      case 'visual': {
        const fakes = getFakes(ans, 3);
        level.imageOptions = [
          { id: "c1", url: `https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&q=80`, label: ans },
          { id: "c2", url: `https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80`, label: fakes[0] },
          { id: "c3", url: `https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80`, label: fakes[1] },
          { id: "c4", url: `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80`, label: fakes[2] }
        ].sort(() => Math.random() - 0.5);
        break;
      }
      case 'math':
        level.equation = `${ans} = x + ${index}. Find x? (Just type ${ans})`;
        break;
      case 'memory':
        level.pairs = [
          { id: 1, val: ans }, { id: 1, val: ans.toUpperCase() },
          { id: 2, val: "X" }, { id: 2, val: "XX" }
        ];
        break;
      case 'spatial': {
        level.gridSize = 4;
        const w = ans.toUpperCase();
        let path = [];
        
        while (true) {
          path = [];
          let rX = Math.floor(Math.random() * level.gridSize);
          let rY = Math.floor(Math.random() * level.gridSize);
          path.push({ x: rX, y: rY, char: w[0] });
          let valid = true;

          for (let c = 1; c < w.length; c++) {
            const neighs = [
              {x: rX+1, y: rY}, {x: rX-1, y: rY}, {x: rX, y: rY+1}, {x: rX, y: rY-1}
            ].filter(n => n.x >= 0 && n.x < level.gridSize && n.y >= 0 && n.y < level.gridSize)
             .filter(n => !path.some(p => p.x === n.x && p.y === n.y));
            
            if (neighs.length === 0) {
              valid = false;
              break;
            }
            const next = neighs[Math.floor(Math.random() * neighs.length)];
            rX = next.x; rY = next.y;
            path.push({ x: rX, y: rY, char: w[c] });
          }
          if (valid) break;
        }

        level.targetPath = path;
        level.grid = Array(level.gridSize * level.gridSize).fill("O");
        path.forEach(p => { level.grid[p.y * level.gridSize + p.x] = p.char; });
        
        const ALPHAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        for (let i = 0; i < level.grid.length; i++) {
          if (level.grid[i] === "O") {
            level.grid[i] = ALPHAS[Math.floor(Math.random() * ALPHAS.length)];
          }
        }
        break;
      }
      case 'mechanical':
        level.gears = [{ syllable: ans, rotation: 90 + Math.floor(diffScale*180), targetRotation: 0 }];
        break;
      case 'physics':
        level.targetWeight = 5 + Math.floor(diffScale * 15);
        break;
      case 'lore':
        level.loreText = `The ancient scroll whispers of a word... ${ans}.`;
        break;
      case 'meta':
        break;
      case 'platformer': {
        const sentences = [
          "THE CAT JUMPS", "I AM FAST", "WE GO HOME", "SHE LIKES TO PLAY", 
          "HE IS VERY TALL", "A RED APPLE", "MY DOG RUNS", "LOOK AT THE SUN",
          "READ THIS OLD BOOK", "THE SKY IS BLUE", "FISH SWIM IN WATER",
          "BIRDS FLY VERY HIGH", "STARS SHINE AT NIGHT", "THE QUEEN IS HERE",
          "A GOOD IDEA", "THE FIRE BURNS"
        ];
        const targetSentence = sentences[Math.floor(Math.random() * sentences.length)];
        const sentenceWords = targetSentence.split(' ');
        
        level.sentence = targetSentence;
        level.stages = sentenceWords.map(w => {
          const fake1 = WORDS[Math.floor(Math.random() * WORDS.length)].w.toUpperCase();
          const fake2 = WORDS[Math.floor(Math.random() * WORDS.length)].w.toUpperCase();
          // We don't care if there's a tiny overlap occasionally, just want 2 fakes
          return [w, fake1, fake2].sort(() => Math.random() - 0.5);
        });

        // Generate masked sentence hint (reveal random characters)
        const maskedSentence = targetSentence.split('').map(c => 
          c === ' ' ? ' ' : (Math.random() > 0.6 ? c : '_')
        ).join('');

        level.hints = [
          "Connect the sequential blocks to form a logical sentence.",
          `Sentence structure: ${sentenceWords.length} words long.`,
          `Partial Reveal: ${maskedSentence}`
        ];

        break;
      }
      case 'crafting':
        level.parts = ans.split('').sort(() => Math.random() - 0.5);
        break;
      case 'decision': {
        const fakes = getFakes(ans, 1);
        level.prompt = `You approach a fork. Do you choose ${ans} or ${fakes[0]}?`;
        level.branches = [{ label: ans, val: ans, correct: true }, { label: fakes[0], val: fakes[0], correct: false }].sort(() => Math.random() - 0.5);
        break;
      }
      case 'survival': {
        const fakes = getFakes(ans, 2);
        level.timer = 15 - Math.floor(diffScale * 10);
        level.options = [ans, ...fakes].sort(() => Math.random() - 0.5);
        break;
      }
      case 'lockpick':
        level.difficultyParams = {
          speed: Math.floor(50 + diffScale * 350),
          tolerance: Math.floor(40 - diffScale * 30)
        };
        break;
      default:
        break; 
    }
    return level;
  };

  // Generate Normal Worlds
  PUZZLES.forEach(puzzle => {
    const world = {
      id: puzzle.id,
      name: puzzle.name,
      description: puzzle.desc,
      levels: []
    };
    for (let i = 0; i < 50; i++) {
      world.levels.push(createLevelSettings(puzzle.id, WORDS[i], i, 50));
    }
    worlds.push(world);
  });

  // Generate Final Battle World
  const finalWorld = {
    id: 'final_battle',
    name: 'Final Battle',
    description: 'Survive 60 randomized maximum-difficulty challenges!',
    levels: []
  };

  for (let i = 0; i < 60; i++) {
    const randomPuzzleId = PUZZLES[Math.floor(Math.random() * PUZZLES.length)].id;
    // We have exactly 60 words available now (indices 0 to 59)
    finalWorld.levels.push(createLevelSettings(randomPuzzleId, WORDS[i], i, 60));
  }
  worlds.push(finalWorld);

  return { worlds };
}

const data = generateLevels();
const outPath = path.join(__dirname, 'levels.json');
fs.writeFileSync(outPath, JSON.stringify(data, null, 2));

console.log(`Generated ${data.worlds.length} worlds with 50 levels each -> Total ${data.worlds.length * 50} levels.`);
