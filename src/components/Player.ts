import { PLAYER_DIMENSIONS, WALL_WIDTH } from "../constants";
import { CANVAS_DIMENSIONS } from "../constants";
import { GROUND_HEIGHT } from "../constants";
import { Movement } from "../utils/enum";
import { Sprite } from "../Sprite";
import { Arrow } from "./Arrow";
import { GameManager } from "../GameManager";
import playerOneImgSrc from "/hero.png";
import playerTwoImgSrc from "/hero-2.png";
import walkLeftImgSrc from "/walk_left.png";
import walkRightImgSrc from "/walk_right.png";
import harpoonImgSrc from "/harpoon_new.png";
import idleImgSrc from "/idle_new.png";

/* The Player class represents a player in a game with properties such as position, movement, sprite,
controls, life, score, and power-ups. */
export class Player {
  imgSource!: string;
  walkLeftImg!: HTMLImageElement;
  walkRightImg!: HTMLImageElement;
  harpoonImg!: HTMLImageElement;
  heroImg!: HTMLImageElement;
  idleImg!: HTMLImageElement;
  imagesLoaded: boolean;
  ctx: CanvasRenderingContext2D;
  posX!: number;
  posY: number;
  movement?: Movement;
  dx: number;
  playerWidth: number;
  playerHeight: number;
  collisionOffsetX: number;
  collisionOffsetY: number;
  collisionWidth: number;
  collisionHeight: number;
  frameX: number;
  frameY: number;
  gameFrame: number;
  staggerFrame: number;
  sprite!: Sprite;
  controls?: { left: string; right: string; shoot: string };
  tempMovement?: Movement;
  life: number;
  score: number;
  powerUps: number[];
  initialPosX: number;
  arrow: Arrow | null;
  isHittable?: boolean;
  isShooting: boolean;
  shootingTimer: number;

  constructor(
    ctx: CanvasRenderingContext2D,
    playerIndex: number,
    initialLife: number,
    initialScore: number
  ) {
    this.ctx = ctx;
    this.playerHeight = PLAYER_DIMENSIONS.PLAYER_HEIGHT;
    this.playerWidth = PLAYER_DIMENSIONS.PLAYER_WIDTH;
    
    // Collision box adjustments for tighter fit
    this.collisionOffsetX = 8; // 8px padding from left/right
    this.collisionOffsetY = 15; // 15px from top (head area)
    this.collisionWidth = this.playerWidth - (this.collisionOffsetX * 2); // Remove padding from both sides
    this.collisionHeight = this.playerHeight - this.collisionOffsetY - 5; // Remove from top and small from bottom
    
    this.posY =
      CANVAS_DIMENSIONS.CANVAS_HEIGHT - GROUND_HEIGHT - this.playerHeight + 10;
    this.dx = 3;
    this.movement = Movement.STATIONARY;
    this.frameX = 0;
    this.frameY = 0;
    this.gameFrame = 0;
    this.staggerFrame = 20;
    this.life = initialLife;
    this.score = initialScore;
    this.powerUps = [];
    this.initialPosX =
      playerIndex === 0
        ? WALL_WIDTH
        : CANVAS_DIMENSIONS.CANVAS_WIDTH - WALL_WIDTH - this.playerWidth;
    this.posX = this.initialPosX;
    this.arrow = new Arrow(ctx, this.posX); //each player should have an instance of arrow to determine the score
    this.isShooting = false;
    this.shootingTimer = 0;
    this.imagesLoaded = false;
    
    // Set controls based on player index
    if (playerIndex === 0) {
      this.imgSource = playerOneImgSrc;
      this.controls = {
        left: "ArrowLeft",
        right: "ArrowRight",
        shoot: "Space",
      };
      this.posX = WALL_WIDTH;
    } else if (playerIndex === 1) {
      this.imgSource = playerTwoImgSrc;
      this.controls = { left: "KeyA", right: "KeyD", shoot: "KeyW" };
      this.posX = WALL_WIDTH + this.playerWidth;
    }
    
    // Load all sprite images
    this.loadImages();
  }

  get x() {
    return this.posX + this.collisionOffsetX;
  }

  get y() {
    return this.posY + this.collisionOffsetY;
  }

  get width() {
    return this.collisionWidth;
  }

  get height() {
    return this.collisionHeight;
  }

  loadImages() {
    let loadedCount = 0;
    const totalImages = 5;
    
    const onImageLoad = () => {
      loadedCount++;
      if (loadedCount === totalImages) {
        this.imagesLoaded = true;
      }
    };
    
    // Load hero image
    this.heroImg = new Image();
    this.heroImg.crossOrigin = "anonymous";
    this.heroImg.onload = onImageLoad;
    this.heroImg.onerror = () => {
      console.warn("Failed to load hero image:", this.imgSource);
      onImageLoad();
    };
    this.heroImg.src = this.imgSource;
    
    // Load idle image
    this.idleImg = new Image();
    this.idleImg.crossOrigin = "anonymous";
    this.idleImg.onload = onImageLoad;
    this.idleImg.onerror = () => {
      console.warn("Failed to load idle image:", idleImgSrc);
      onImageLoad();
    };
    this.idleImg.src = idleImgSrc;
    
    // Load walk left image
    this.walkLeftImg = new Image();
    this.walkLeftImg.crossOrigin = "anonymous";
    this.walkLeftImg.onload = onImageLoad;
    this.walkLeftImg.onerror = () => {
      console.warn("Failed to load walk left image:", walkLeftImgSrc);
      onImageLoad();
    };
    this.walkLeftImg.src = walkLeftImgSrc;
    
    // Load walk right image
    this.walkRightImg = new Image();
    this.walkRightImg.crossOrigin = "anonymous";
    this.walkRightImg.onload = onImageLoad;
    this.walkRightImg.onerror = () => {
      console.warn("Failed to load walk right image:", walkRightImgSrc);
      onImageLoad();
    };
    this.walkRightImg.src = walkRightImgSrc;
    
    // Load harpoon image
    this.harpoonImg = new Image();
    this.harpoonImg.crossOrigin = "anonymous";
    this.harpoonImg.onload = onImageLoad;
    this.harpoonImg.onerror = () => {
      console.warn("Failed to load harpoon image:", harpoonImgSrc);
      onImageLoad();
    };
    this.harpoonImg.src = harpoonImgSrc;
  }

  draw() {
    // Only draw if images are loaded
    if (!this.imagesLoaded) {
      // Draw a temporary colored rectangle while loading
      this.ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
      this.ctx.fillRect(this.posX, this.posY, this.playerWidth, this.playerHeight);
      console.log(`Player at (${this.posX}, ${this.posY}) - Images loading...`);
      return;
    }

    let currentImage: HTMLImageElement;
    
    // Select appropriate image based on state
    if (this.isShooting) {
      currentImage = this.harpoonImg;
    } else if (this.movement === Movement.LEFT) {
      currentImage = this.walkLeftImg;
    } else if (this.movement === Movement.RIGHT) {
      currentImage = this.walkRightImg;
    } else {
      currentImage = this.idleImg;
    }
    
    // Calculate scaling to fit player dimensions while maintaining aspect ratio
    const imageAspectRatio = currentImage.naturalWidth / currentImage.naturalHeight;
    const playerAspectRatio = this.playerWidth / this.playerHeight;
    
    let drawWidth = this.playerWidth;
    let drawHeight = this.playerHeight;
    let offsetX = 0;
    let offsetY = 0;
    
    if (imageAspectRatio > playerAspectRatio) {
      // Image is wider than player area - fit to width
      drawHeight = this.playerWidth / imageAspectRatio;
      offsetY = (this.playerHeight - drawHeight) / 2;
    } else {
      // Image is taller than player area - fit to height
      drawWidth = this.playerHeight * imageAspectRatio;
      offsetX = (this.playerWidth - drawWidth) / 2;
    }
    
    try {
      this.ctx.drawImage(
        currentImage,
        this.posX + offsetX,
        this.posY + offsetY,
        drawWidth,
        drawHeight
      );
    } catch (error) {
      // Fallback to colored rectangle if drawing fails
      this.ctx.fillStyle = 'rgba(0, 255, 0, 0.7)';
      this.ctx.fillRect(this.posX, this.posY, this.playerWidth, this.playerHeight);
      console.warn("Failed to draw player image:", error);
    }
    
    // DEBUG: Draw collision boundary (actual collision box)
    this.ctx.strokeStyle = '#FF0000'; // Red border for collision
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(
      this.posX + this.collisionOffsetX, 
      this.posY + this.collisionOffsetY, 
      this.collisionWidth, 
      this.collisionHeight
    );
    
    // DEBUG: Draw sprite boundary (visual reference)
    this.ctx.strokeStyle = '#00FFFF'; // Cyan border for sprite area
    this.ctx.lineWidth = 1;
    this.ctx.strokeRect(this.posX, this.posY, this.playerWidth, this.playerHeight);
    
    // DEBUG: Draw position info
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.font = '12px Arial';
    this.ctx.fillText(
      `Pos:(${Math.round(this.posX)}, ${Math.round(this.posY)}) Col:(${Math.round(this.x)}, ${Math.round(this.y)})`, 
      this.posX, 
      this.posY - 5
    );
    
    // DEBUG: Draw collision center point
    const centerX = this.x + this.width / 2;
    const centerY = this.y + this.height / 2;
    this.ctx.fillStyle = '#00FF00'; // Green center point
    this.ctx.fillRect(centerX - 2, centerY - 2, 4, 4);
  }

  update() {
    // Update shooting timer
    if (this.isShooting) {
      this.shootingTimer--;
      if (this.shootingTimer <= 0) {
        this.isShooting = false;
      }
    }
    
    if (this.movement === Movement.LEFT && this.posX >= WALL_WIDTH) {
      this.posX -= this.dx;
    }

    //if wall is present in between
    GameManager.walls.forEach((wall) => {
      if (this.posX >= wall.posX - this.playerWidth) {
        this.posX -= this.dx;
      }
    });

    if (
      this.movement === Movement.RIGHT &&
      this.posX + this.playerWidth <=
        CANVAS_DIMENSIONS.CANVAS_WIDTH - WALL_WIDTH
    ) {
      this.posX += this.dx;
    }
    if (this.arrow) {
      this.arrow.update();
    }
  }
  updateLives() {
    this.life = this.life - 1;
  }
  incrementScore() {
    this.score += 1;
    console.log(this.score);
  }

  activateStickyArrow() {
    Arrow.isSticky = true;
  }

  shootArrow() {
    if (!this.arrow || !this.arrow.isActive) {
      this.arrow = new Arrow(this.ctx, this.posX + this.playerWidth / 2);
      // Set shooting state for harpoon sprite
      this.isShooting = true;
      this.shootingTimer = 30; // Show harpoon sprite for 30 frames (~0.5 seconds at 60fps)
    }
  }
}
