import { GameManager } from "./GameManager";
import { Bubble } from "./components/Bubble";
import { Wall } from "./components/Wall";
import {
  LEVEL_ONE,
  LEVEL_TWO,
  LEVEL_THREE,
  LEVEL_FOUR,
  LEVEL_FIVE,
} from "./utils/levels";

/* The LevelLoader class in TypeScript manages loading levels for a game, applying level configurations
such as background image, bubbles, and walls. */
export class LevelLoader {
  private gameManager: GameManager;
  public levels: any[];
  private currentLevelIndex: number;
  private bubble?: Bubble;
  wall?: Wall;
  level: number;

  constructor(gameManager: GameManager) {
    this.gameManager = gameManager;
    this.levels = [LEVEL_ONE, LEVEL_TWO, LEVEL_THREE, LEVEL_FOUR, LEVEL_FIVE];
    this.currentLevelIndex = 0;
    this.level = 1;
  }

  loadLevel(levelIndex: number) {
    const level = this.levels[levelIndex];
    this.applyLevelConfig(level);
    this.currentLevelIndex = levelIndex;
  }

  loadNextLevel() {
    const nextLevelIndex = this.currentLevelIndex + 1;
    if (nextLevelIndex < this.levels.length) {
      this.level += 1;
      this.loadLevel(nextLevelIndex);
      this.gameManager.resetTimer();
    } else {
      return;
    }
  }

  private applyLevelConfig(level: any) {
    this.gameManager.bgImage = new Image();
    this.gameManager.bgImage.src = level.imageSrc;
    this.gameManager.level = level.level;
    this.gameManager.numberOfBubbles = level.Bubbles.length;
    GameManager.bubbleArray = [];
    GameManager.walls = [];
    this.gameManager.isWallPresent = level.isWallPresent;

    // Define different color schemes for each level using yellow gradient theme
    const levelColors = {
      1: { highlight: "#ffe58f", main: "#faad14", shadow: "#e89611" },        // Bright yellow bubbles for Level 1
      2: { highlight: "#ffe58f", main: "#faad14", shadow: "#d4941a" },        // Golden yellow bubbles for Level 2
      3: { highlight: "#ffe58f", main: "#faad14", shadow: "#c7851f" },        // Warm yellow bubbles for Level 3
      4: { highlight: "#ffe58f", main: "#faad14", shadow: "#b8761e" },        // Deep yellow bubbles for Level 4
      5: { highlight: "#ffe58f", main: "#faad14", shadow: "#a66d1d" }         // Rich yellow bubbles for Level 5
    };

    const colors = levelColors[level.level as keyof typeof levelColors] || levelColors[1];

    for (let i = 0; i < level.Bubbles.length; i++) {
      const bubbleConfig = level.Bubbles[i];
      const bubbleCenterX = bubbleConfig.centerX;

      this.bubble = new Bubble(
        this.gameManager.ctx,
        i,
        bubbleConfig.radius,
        bubbleCenterX,
        bubbleConfig.centerY,
        colors.highlight,
        colors.main,
        colors.shadow
      );
      GameManager.bubbleArray.push(this.bubble);
    }

    if (level.wallsPosX && level.wallsPosX.length > 0) {
      level.wallsPosX.forEach((wallX: number) => {
        const wall = new Wall(this.gameManager.ctx, wallX);
        GameManager.walls.push(wall);
      });
    }

    this.gameManager.initialSetup();
  }
}
