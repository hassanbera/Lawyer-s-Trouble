import { CustomGamesCreator } from "./CustomGameCreator";
import { LevelSelector } from "./LevelSelector";
import { CANVAS_DIMENSIONS } from "./constants";
import backgroundImgSrc from "/duvar.png";
import foregroundImgSrc from "/Starting_Screen_new.png";


/* The `StartScreen` class in TypeScript creates a start screen UI with buttons for one player, two
players, and creating a game, along with event listeners for each button. */
export class StartScreen {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  onePlayerButton!: HTMLButtonElement;
  twoPlayersButton!: HTMLButtonElement;
  settingsButton!: HTMLButtonElement;
  createGameButton!: HTMLButtonElement;
  backgroundWallImg: HTMLImageElement;
  foregroundImg: HTMLImageElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = this.canvas.getContext("2d")!;

    this.backgroundWallImg = new Image();
    this.backgroundWallImg.src = backgroundImgSrc;

    this.foregroundImg = new Image();
    this.foregroundImg.src = foregroundImgSrc;

    this.createUI();
    this.addEventListeners();
  }
  createUI() {
    this.clearCanvas();

    this.backgroundWallImg.onload = () => {
      this.ctx.drawImage(
        this.backgroundWallImg,
        0,
        0,
        this.canvas.width,
        this.canvas.height
      );
    };

    this.foregroundImg.onload = () => {
      this.ctx.drawImage(
        this.foregroundImg,
        CANVAS_DIMENSIONS.CANVAS_WIDTH - 400,
        CANVAS_DIMENSIONS.CANVAS_HEIGHT - 400,
        400,
        400
      );
      this.drawTitle();
    };

    this.onePlayerButton = this.createButton("One Player", 400, 300);
    this.twoPlayersButton = this.createButton("Two Players", 400, 400);
    this.createGameButton = this.createButton("Create Game", 400, 500);
  }
  drawTitle() {
    this.ctx.font = 'italic 80px "Comic Sans MS", sans-serif';
    
    // Create gradient from white to #faad14
    const gradient = this.ctx.createLinearGradient(
      this.canvas.width / 2 - 200, 130,
      this.canvas.width / 2 + 200, 170
    );
    gradient.addColorStop(0, "white");
    gradient.addColorStop(1, "#faad14");
    
    this.ctx.fillStyle = gradient;
    this.ctx.lineWidth = 3;
    this.ctx.textAlign = "center";
    this.ctx.fillText("Lawyer's Trouble", this.canvas.width / 2, 150);
  }
  createButton(text: string, x: number, y: number): HTMLButtonElement {
    const button = document.createElement("button");
    button.innerText = text;
    button.style.position = "absolute";
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
    button.style.padding = "20px";
    button.style.fontSize = "24px";
    button.style.border = "none";
    button.style.background = "linear-gradient(135deg, #ad6800, #faad14)"; // Gradient background
    button.style.color = "white"; // White font color
    button.style.borderRadius = "10px";
    button.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.3)";
    button.style.cursor = "pointer";
    button.style.transition = "all 0.3s ease"; // Smooth transition for hover
    
    // Add hover effects
    button.addEventListener("mouseenter", () => {
      button.style.background = "linear-gradient(135deg, #faad14, #ad6800)"; // Reversed gradient on hover
      button.style.transform = "translateY(-2px)"; // Slight lift effect
      button.style.boxShadow = "0 6px 12px rgba(0, 0, 0, 0.4)";
    });
    
    button.addEventListener("mouseleave", () => {
      button.style.background = "linear-gradient(135deg, #ad6800, #faad14)"; // Original gradient
      button.style.transform = "translateY(0)";
      button.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.3)";
    });
    
    document.body.appendChild(button);
    return button;
  }
  addEventListeners() {
    this.onePlayerButton.addEventListener("click", () => {
      this.clearUI();
      new LevelSelector(this.canvas, 1);
    });
    this.twoPlayersButton.addEventListener("click", () => {
      this.clearUI();
      new LevelSelector(this.canvas, 2);
    });
    this.createGameButton.addEventListener("click", () => {
      this.clearUI();
      new CustomGamesCreator(this.canvas);
    });
  }
  clearCanvas() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
  clearUI() {
    document.body.removeChild(this.onePlayerButton);
    document.body.removeChild(this.twoPlayersButton);
    document.body.removeChild(this.createGameButton);
    this.onePlayerButton = undefined!;
    this.twoPlayersButton = undefined!;
    this.createGameButton = undefined!;
  }
}
