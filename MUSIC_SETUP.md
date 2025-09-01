# Background Music Setup Instructions

## How to Add Your Music File

### Step 1: Add Music File
1. Place your music file (e.g., `your-music.mp3`) in the `/public/` directory
2. Supported formats: `.mp3`, `.wav`, `.ogg`

### Step 2: Update StartScreen (Menu Music)
In `src/StartScreen.ts`:

1. **Uncomment the import line** (line 7):
```typescript
import backgroundMusicSrc from "/your-music-file.mp3";
```

2. **Uncomment the music initialization** (lines 28-32):
```typescript
this.backgroundMusic = new Audio(backgroundMusicSrc);
this.backgroundMusic.loop = true;
this.backgroundMusic.volume = 0.3;
this.playBackgroundMusic();
```

### Step 3: Update GameManager (Level Music)
In `src/GameManager.ts`:

1. **Uncomment the import line** (line 21):
```typescript
import levelMusicSrc from "/your-music-file.mp3";
```

2. **Uncomment the music initialization** (lines 100-104):
```typescript
GameManager.backgroundMusic = new Audio(levelMusicSrc);
GameManager.backgroundMusic.loop = true;
GameManager.backgroundMusic.volume = 0.3;
this.playBackgroundMusic();
```

### Step 4: Replace Filenames
Replace `"/your-music-file.mp3"` with your actual filename, for example:
- `"/adamlar-orada-oratada.mp3"`
- `"/background-music.mp3"`
- `"/game-music.wav"`

## Example Setup

If your music file is named `game-music.mp3`:

**StartScreen.ts:**
```typescript
import backgroundMusicSrc from "/game-music.mp3";
```

**GameManager.ts:**
```typescript
import levelMusicSrc from "/game-music.mp3";
```

## Volume Control
- Default volume is set to 0.3 (30%)
- Adjust by changing: `volume = 0.3` to your preferred level (0.0 to 1.0)

## Browser Autoplay Policy
- Modern browsers may block autoplay
- Music will start when user interacts with the page
- This is handled automatically in the code

## Music Features
- ✅ Loops automatically
- ✅ Menu music stops when starting game
- ✅ Level music plays during gameplay
- ✅ Volume control
- ✅ Autoplay policy handling

## File Structure
```
/public/
  ├── your-music-file.mp3  ← Add your music here
  ├── Game_Over.png
  ├── duvar.png
  └── ...other assets
```

## Note
Make sure your music file is properly licensed for your intended use.