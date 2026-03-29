import React from "react";
import Obstacle from "../components/Obstacle";
import { OBSTACLE_WIDTH, OBSTACLE_HEIGHT, CAR_WIDTH, CAR_HEIGHT, SCREEN_WIDTH, SCREEN_HEIGHT, ROAD_SPEED, OBSTACLE_SPAWN_INTERVAL } from "../utils/constants";

let lastSpawnTime = 0;

const ROAD_WIDTH = SCREEN_WIDTH * (6 / 8); // Based on flex: 1, 6, 1
const ROAD_START = SCREEN_WIDTH * (1 / 8);
const LANE_WIDTH = ROAD_WIDTH / 3;

const GameLogic = (entities: any, { touches, time, dispatch }: any) => {
  const player = entities.player;

  // Handle player movement
  const touch = touches.find((t: any) => t.type === "move");
  if (touch) {
    player.position[0] += touch.delta.pageX;
    // Boundary check (stay on road)
    if (player.position[0] < ROAD_START + CAR_WIDTH / 2) player.position[0] = ROAD_START + CAR_WIDTH / 2;
    if (player.position[0] > ROAD_START + ROAD_WIDTH - CAR_WIDTH / 2) player.position[0] = ROAD_START + ROAD_WIDTH - CAR_WIDTH / 2;
  }

  // Calculate Level and Difficulty
  // We use the score from the state transmitted via dispatch/event
  // However, for immediate feedback in the loop, we can track level inside or pass it.
  // Here we'll derive it from the entities if possible, but the best way is to use the score.
  // Since score is managed in App.tsx, we can pass it via entities or just use a local counter if we had one.
  // Let's assume we add 'score' to the entities or just calculate it from deleted obstacles.
  // BETTER: App.tsx can pass the current score into the entities object.
  
  const SPAWN_INTERVAL = 1000;
  const currentScore = entities.score || 0;

  // Level Win Condition: Every 10 points completed
  if (currentScore > 0 && currentScore % 10 === 0 && entities.lastWinScore !== currentScore) {
    entities.lastWinScore = currentScore; // Prevent multiple dispatches for same score
    dispatch({ type: "level-win" });
    return entities;
  }

  const level = Math.floor(currentScore / 10) + 1;
  // Balanced speed scaling: +1.5 per level
  const currentSpeed = ROAD_SPEED + (level - 1) * 1.5;
  // Balanced spawn rate: -100ms per level, minimum 500ms
  const currentSpawnInterval = Math.max(500, SPAWN_INTERVAL - (level - 1) * 100);

  // Move and Spawn Obstacles
  Object.keys(entities).forEach((key) => {
    if (key.startsWith("obstacle_")) {
      // Use individual speed if available, otherwise currentSpeed
      const speed = entities[key].speed || currentSpeed;
      entities[key].position[1] += speed;

      // Remove if off screen
      if (entities[key].position[1] > SCREEN_HEIGHT + OBSTACLE_HEIGHT) {
        delete entities[key];
        // Increment score directly in entities for reliable logic
        const newScore = (entities.score || 0) + 1;
        entities.score = newScore;
        dispatch({ type: "score", value: newScore });
      } else {
        // Collision detection - using smaller hitboxes for better feel with large images
        const distY = Math.abs(player.position[1] - entities[key].position[1]);
        const distX = Math.abs(player.position[0] - entities[key].position[0]);

        // Using even tighter hitboxes to ensure only the car body triggers collision
        if (distX < 30 && distY < 60) {
          dispatch({ type: "game-over" });
        }
      }
    }
  });

  // Spawn new obstacle based on dynamic interval
  if (time.current - lastSpawnTime > currentSpawnInterval) {
    lastSpawnTime = time.current;
    const id = Date.now();
    const lane = Math.floor(Math.random() * 3); // 0, 1, or 2
    const laneCenterX = ROAD_START + (lane * LANE_WIDTH) + (LANE_WIDTH / 2);

    // Moderate speed variation for this specific obstacle (+/- 10% of currentSpeed)
    const speedVariation = currentSpeed * 0.1;
    const randomSpeed = currentSpeed + (Math.random() * speedVariation * 2 - speedVariation);

    entities[`obstacle_${id}`] = {
      position: [laneCenterX, -OBSTACLE_HEIGHT],
      renderer: Obstacle,
      speed: randomSpeed,
    };
  }

  // Sync level back if needed for UI, but App.tsx will handle it
  entities.level = level;

  return entities;
};

export default GameLogic;
