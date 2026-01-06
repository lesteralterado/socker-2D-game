import Phaser from "phaser"
import LoadingScene from "./scenes/LoadingScene"
import StartScene from "./scenes/StartScene"
import GameScene from "./scenes/GameScene"
import VictoryScene from "./scenes/VictoryScene"
import { screenSize, debugConfig, renderConfig } from "./gameConfig.json"

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: screenSize.width.value,
  height: screenSize.height.value,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  loader: {
    crossOrigin: "anonymous",
  },
  dom: {
    createContainer: true,
  },
  physics: {
    default: "arcade",
    arcade: {
      fps: 60,
      debug: debugConfig.debug.value,
      debugShowBody: debugConfig.debugShowBody.value,
      debugShowStaticBody: debugConfig.debugShowStaticBody.value,
      debugShowVelocity: debugConfig.debugShowVelocity.value,
      gravity: { x: 0, y: 0 },
      timeScale: 1.0,
      overlapBias: 4,
      tileBias: 16,
    },
  },
  pixelArt: renderConfig.pixelArt.value,
  scene: [LoadingScene, StartScene, GameScene, VictoryScene],
  backgroundColor: "#000000",
}

export default new Phaser.Game(config)