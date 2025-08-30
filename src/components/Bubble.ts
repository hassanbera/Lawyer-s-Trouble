import { GameManager } from "../GameManager";
import { Wall } from "./Wall";
import { GROUND_HEIGHT, CANVAS_DIMENSIONS, WALL_WIDTH } from "../constants";
import {
  BUBBLE_CENTER_X,
  BUBBLE_CENTER_Y,
  MAX_BUBBLE_RADIUS,
  BUBBLE_DY,
  BUBBLE_DX,
} from "../constants";
import { GRAVITY } from "../constants";

/* The Bubble class in TypeScript represents a bubble object with properties and methods for drawing,
updating, splitting, and calculating velocity. */
export class Bubble {
  ctx: CanvasRenderingContext2D;
  centerX: number;
  centerY: number;
  radius: number;
  dy: number;
  dx: number;
  numberOfBubbles: number;
  bubblePlayerDx?: number;
  bubblePlayerDy?: number;
  bubblePlayerDistance?: number;
  closestPlayerPosX?: number;
  closestPlayerPosY?: number;
  isBubbleArrowCollisionTrue?: boolean;
  isPlayerBubbleCollisionTrue?: boolean;
  mass: number;
  gravity: number;
  wall?: Wall;
  // Color properties for customizable bubble appearance
  highlightColor: string;
  mainColor: string;
  shadowColor: string;
  constructor(
    ctx: CanvasRenderingContext2D,
    numberOfBubbles: number,
    radius: number,
    bubbleCenterX: number,
    bubbleCenterY: number,
    highlightColor: string = "white",
    mainColor: string = "blue",
    shadowColor: string = "darkblue"
  ) {
    this.ctx = ctx;
    this.centerX = bubbleCenterX;
    this.centerY = bubbleCenterY;
    this.radius = radius;
    this.gravity = GRAVITY;
    this.dy = BUBBLE_DY;
    this.dx = BUBBLE_DX;
    this.numberOfBubbles = numberOfBubbles;
    this.mass = this.radius;
    // Set bubble colors with defaults (blue instead of red)
    this.highlightColor = highlightColor;
    this.mainColor = mainColor;
    this.shadowColor = shadowColor;
  }

  getBallGradient(
    highlightColor: string,
    mainColor: string,
    shadowColor: string
  ) {
    const gradient = this.ctx.createRadialGradient(
      this.centerX - this.radius / 3, // Inner circle x
      this.centerY - this.radius / 3, // Inner circle y
      this.radius / 6, // Inner circle radius
      this.centerX, // Outer circle x
      this.centerY, // Outer circle y
      this.radius // Outer circle radius
    );

    // Clean gradient with only specified colors
    gradient.addColorStop(0, highlightColor); // #ffe58f
    gradient.addColorStop(1, mainColor); // #faad14

    return gradient;
  }

  drawShadow(centerX: number, centerY: number) {
    // Save the current context state
    this.ctx.save();
    
    // Set shadow properties with specified color #feffe6
    this.ctx.shadowColor = "#feffe6"; // All-round shadow color
    this.ctx.shadowBlur = this.radius / 2; // Shadow blur for all-round effect
    this.ctx.shadowOffsetX = 0; // No horizontal offset for all-round shadow
    this.ctx.shadowOffsetY = 0; // No vertical offset for all-round shadow
    
    // Draw the main bubble circle to create shadow
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, this.radius, 0, 2 * Math.PI, false);
    this.ctx.fillStyle = "rgba(254, 255, 230, 0.5)"; // Semi-transparent #feffe6
    this.ctx.fill();
    this.ctx.closePath();
    
    // Restore the context state
    this.ctx.restore();
  }

  get x() {
    return this.centerX;
  }

  get y() {
    return this.centerY;
  }

  get r() {
    return this.radius;
  }

  draw(centerX: number, centerY: number) {
    // First draw the all-round shadow
    this.drawShadow(centerX, centerY);
    
    // Then draw the main bubble with clean gradient
    const gradient = this.getBallGradient(this.highlightColor, this.mainColor, this.shadowColor);

    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, this.radius, 0, 2 * Math.PI, false);
    this.ctx.fillStyle = gradient;
    this.ctx.fill();
    this.ctx.closePath();
  }

  calculateInitialVelocity(radius: number): number {
    const baseVelocity = -4; // Base upward velocity value
    const maxRadius = MAX_BUBBLE_RADIUS;
    const velocityScalingFactor = radius / maxRadius; // Linear scaling factor
    return baseVelocity * (1 + velocityScalingFactor); // Adjusted velocity
  }

  update() {
    this.dy += this.gravity;
    this.centerX += this.dx;
    this.centerY += this.dy;

    if (
      this.centerY + this.radius >=
      CANVAS_DIMENSIONS.CANVAS_HEIGHT - GROUND_HEIGHT
    ) {
      this.centerY =
        CANVAS_DIMENSIONS.CANVAS_HEIGHT - GROUND_HEIGHT - this.radius;
      this.dy = this.calculateInitialVelocity(this.radius);
    }

    if (
      this.centerX + this.radius >=
        CANVAS_DIMENSIONS.CANVAS_WIDTH - WALL_WIDTH ||
      this.centerX - this.radius <= WALL_WIDTH
    ) {
      this.dx *= -1;
    }

    GameManager.walls.forEach((wall) => {
      if (
        (this.centerX + this.radius >= wall.posX &&
          this.centerX + this.radius <= wall.posX + WALL_WIDTH / 2) ||
        (this.centerX - this.radius <= wall.posX + WALL_WIDTH / 2 &&
          this.centerX + this.radius > wall.posX)
      ) {
        this.dx *= -1;
      }
    });
  }

  splitBubbles() {
    this.radius /= 2;

    const bubble1 = new Bubble(
      this.ctx,
      this.numberOfBubbles,
      this.radius,
      this.centerX,
      this.centerY,
      this.highlightColor,
      this.mainColor,
      this.shadowColor
    );
    bubble1.centerX = this.centerX - this.radius;
    bubble1.centerY = this.centerY;
    bubble1.dx = -Math.abs(this.dx); //move left after splitting
    bubble1.dy = this.calculateInitialVelocity(this.radius) * 0.8;

    //create second new bubble
    const bubble2 = new Bubble(
      this.ctx,
      this.numberOfBubbles,
      this.radius,
      BUBBLE_CENTER_X,
      BUBBLE_CENTER_Y,
      this.highlightColor,
      this.mainColor,
      this.shadowColor
    );
    bubble2.centerX = this.centerX + this.radius;
    bubble2.centerY = this.centerY;
    bubble2.dx = Math.abs(this.dx); //move right after splitting
    bubble2.dy = this.calculateInitialVelocity(this.radius) * 0.8; //animation after splitting

    const index = GameManager.bubbleArray!.indexOf(this);

    if (index >= 0 && index < GameManager.bubbleArray!.length) {
      GameManager.bubbleArray!.splice(index, 1);
    }

    GameManager.bubbleArray!.push(bubble1, bubble2);
  }
}
