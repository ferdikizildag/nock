import React from "react";
import Obstacle from "../components/Obstacle";
import { OBSTACLE_WIDTH, OBSTACLE_HEIGHT, CAR_WIDTH, CAR_HEIGHT, SCREEN_WIDTH, SCREEN_HEIGHT, ROAD_SPEED } from "../utils/constants";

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

  // Move and Spawn Obstacles
  Object.keys(entities).forEach((key) => {
    if (key.startsWith("obstacle_")) {
      entities[key].position[1] += ROAD_SPEED;

      // Remove if off screen
      if (entities[key].position[1] > SCREEN_HEIGHT + OBSTACLE_HEIGHT) {
        delete entities[key];
        dispatch({ type: "score" });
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

  // Spawn new obstacle every 1.5 seconds in one of 3 lanes
  if (time.current - lastSpawnTime > 1500) {
    lastSpawnTime = time.current;
    const id = Date.now();
    const lane = Math.floor(Math.random() * 3); // 0, 1, or 2
    const laneCenterX = ROAD_START + (lane * LANE_WIDTH) + (LANE_WIDTH / 2);

    entities[`obstacle_${id}`] = {
      position: [laneCenterX, -OBSTACLE_HEIGHT],
      renderer: Obstacle,
    };
  }

  return entities;
};

export default GameLogic;
