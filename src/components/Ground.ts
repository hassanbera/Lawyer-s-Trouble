import { GROUND_X, GROUND_HEIGHT } from "../constants";
import { CANVAS_DIMENSIONS } from "../constants";
import { WALL_WIDTH } from "../constants";
import groundImage from "/duvar.png";

/* The GroundWalls class in TypeScript represents the ground walls in a canvas game, including drawing
the walls and displaying player information. */
export class GroundWalls {
  posX: number;
  posY: number;
  width: number;
  height: number;
  ctx: CanvasRenderingContext2D;
  groundImg: HTMLImageElement;
  level: number;
  constructor(ctx: CanvasRenderingContext2D, level: number) {
    this.ctx = ctx;
    this.posX = GROUND_X;
    this.posY = CANVAS_DIMENSIONS.CANVAS_HEIGHT - GROUND_HEIGHT;
    this.width = CANVAS_DIMENSIONS.CANVAS_WIDTH;
    this.height = GROUND_HEIGHT;

    this.groundImg = new Image();
    this.groundImg.src = groundImage;

    this.level = level;
  }

  draw() {
    this.ctx.beginPath();
    this.ctx.drawImage(
      this.groundImg,
      this.posX,
      this.posY,
      this.width,
      this.height
    );
    this.ctx.closePath();
    this.drawTexts(
      "Player 1",
      WALL_WIDTH,
      CANVAS_DIMENSIONS.CANVAS_HEIGHT - 10
    );
    this.drawTexts(
      "Level",
      (CANVAS_DIMENSIONS.CANVAS_WIDTH - WALL_WIDTH) / 2,
      CANVAS_DIMENSIONS.CANVAS_HEIGHT - 50
    );
    this.drawTexts(
      "Player 2",
      CANVAS_DIMENSIONS.CANVAS_WIDTH - WALL_WIDTH - 100,
      CANVAS_DIMENSIONS.CANVAS_HEIGHT - 10
    );
    this.drawTexts(
      this.level.toString(),
      (CANVAS_DIMENSIONS.CANVAS_WIDTH - WALL_WIDTH) / 2 + 25,
      CANVAS_DIMENSIONS.CANVAS_HEIGHT - 10
    );
  }

  drawTexts(text: string, posX: number, posY: number) {
    this.ctx.font = "24px Luckiest Guy";
    const TEXT = text;
    const textMetrics = this.ctx.measureText(TEXT);
    const textWidth = textMetrics.width;
    const textHeight = parseInt(this.ctx.font, 7);
    const PADDING = 7;

    const rectX = posX - PADDING;
    const rectY = posY - textHeight - PADDING;
    const rectWidth = textWidth + 2 * PADDING;
    const rectHeight = textHeight + 2 * PADDING;

    // Check if this is a player label to apply button styling
    if (text === "Player 1" || text === "Player 2") {
      // Create gradient background like buttons
      const gradient = this.ctx.createLinearGradient(rectX, rectY, rectX, rectY + rectHeight);
      gradient.addColorStop(0, "#ad6800");
      gradient.addColorStop(1, "#faad14");
      
      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(rectX, rectY, rectWidth, rectHeight);

      // Add border with rounded corners effect
      this.ctx.strokeStyle = "#8b5000";
      this.ctx.lineWidth = 2;
      this.ctx.strokeRect(rectX, rectY, rectWidth, rectHeight);

      // White text for player labels
      this.ctx.fillStyle = "white";
    } else {
      // Apply same button styling to Level text and numbers
      const gradient = this.ctx.createLinearGradient(rectX, rectY, rectX, rectY + rectHeight);
      gradient.addColorStop(0, "#ad6800");
      gradient.addColorStop(1, "#faad14");
      
      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(rectX, rectY, rectWidth, rectHeight);

      // Add border with rounded corners effect
      this.ctx.strokeStyle = "#8b5000";
      this.ctx.lineWidth = 2;
      this.ctx.strokeRect(rectX, rectY, rectWidth, rectHeight);

      // White text for Level
      this.ctx.fillStyle = "white";
    }
    
    this.ctx.fillText(TEXT, posX, posY);
  }
}
