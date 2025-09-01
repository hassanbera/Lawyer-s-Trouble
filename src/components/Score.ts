import { CANVAS_DIMENSIONS, WALL_WIDTH } from "../constants";

/* The Score class in TypeScript manages and displays scores on a canvas. */
export class Score {
  ctx: CanvasRenderingContext2D;
  score: number;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
    this.score = 0;
  }

  draw(score: number = 0, index: number) {
    // Create white gradient for score text
    const gradient = this.ctx.createLinearGradient(0, CANVAS_DIMENSIONS.CANVAS_HEIGHT - 30, 0, CANVAS_DIMENSIONS.CANVAS_HEIGHT - 10);
    gradient.addColorStop(0, "#ffffff"); // Pure white at top
    gradient.addColorStop(1, "#f0f0f0"); // Slightly off-white at bottom
    
    this.ctx.fillStyle = gradient;
    this.ctx.font = "20px Arial";
    
    // Add text shadow for better visibility
    this.ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
    this.ctx.shadowOffsetX = 1;
    this.ctx.shadowOffsetY = 1;
    this.ctx.shadowBlur = 2;
    
    if (index == 0) {
      this.ctx.fillText(
        `Score: ${score}`,
        WALL_WIDTH + 150,
        CANVAS_DIMENSIONS.CANVAS_HEIGHT - 10
      );
    }
    if (index == 1) {
      this.ctx.fillText(
        `Score: ${score}`,
        WALL_WIDTH + 650,
        CANVAS_DIMENSIONS.CANVAS_HEIGHT - 10
      );
    }
    
    // Reset shadow settings
    this.ctx.shadowColor = "transparent";
    this.ctx.shadowOffsetX = 0;
    this.ctx.shadowOffsetY = 0;
    this.ctx.shadowBlur = 0;
  }
}
