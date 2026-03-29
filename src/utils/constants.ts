import { Dimensions } from "react-native";

const window = Dimensions.get("window") || { width: 400, height: 800 };

export const SCREEN_WIDTH = window.width;
export const SCREEN_HEIGHT = window.height;

export const CAR_WIDTH = 80;
export const CAR_HEIGHT = 140;
export const OBSTACLE_WIDTH = 80;
export const OBSTACLE_HEIGHT = 140;

export const ROAD_SPEED = 5;
export const OBSTACLE_SPAWN_INTERVAL = 1000; // ms
