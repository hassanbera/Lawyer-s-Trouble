// Global Music Manager for continuous background music
import musicSrc from "/Adamlar - Orda Ortada (Official Audio).mp4";

export class GlobalMusicManager {
  private static instance: GlobalMusicManager;
  private backgroundMusic: HTMLAudioElement;
  private isInitialized: boolean = false;

  private constructor() {
    this.backgroundMusic = new Audio(musicSrc);
    this.backgroundMusic.loop = true;
    this.backgroundMusic.volume = 0.3;
    
    // Handle browser autoplay policies
    this.setupAutoplayHandling();
  }

  public static getInstance(): GlobalMusicManager {
    if (!GlobalMusicManager.instance) {
      GlobalMusicManager.instance = new GlobalMusicManager();
    }
    return GlobalMusicManager.instance;
  }

  private setupAutoplayHandling() {
    // Try to play immediately
    this.playMusic();

    // If autoplay is blocked, wait for user interaction
    const playOnInteraction = () => {
      if (!this.isInitialized) {
        this.playMusic();
        // Remove listeners after first successful play
        document.removeEventListener('click', playOnInteraction);
        document.removeEventListener('keydown', playOnInteraction);
        document.removeEventListener('touchstart', playOnInteraction);
      }
    };

    // Add interaction listeners
    document.addEventListener('click', playOnInteraction);
    document.addEventListener('keydown', playOnInteraction);
    document.addEventListener('touchstart', playOnInteraction);
  }

  public playMusic() {
    this.backgroundMusic.play().then(() => {
      this.isInitialized = true;
      console.log("🎵 Adamlar - Orda Ortada music started playing");
    }).catch(e => {
      console.log("🔇 Audio autoplay prevented, waiting for user interaction:", e);
    });
  }

  public pauseMusic() {
    this.backgroundMusic.pause();
  }

  public setVolume(volume: number) {
    this.backgroundMusic.volume = Math.max(0, Math.min(1, volume));
  }

  public getVolume(): number {
    return this.backgroundMusic.volume;
  }

  public isPlaying(): boolean {
    return !this.backgroundMusic.paused;
  }
}

// Initialize global music manager
export const globalMusic = GlobalMusicManager.getInstance();