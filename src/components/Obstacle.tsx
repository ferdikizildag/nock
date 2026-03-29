import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { OBSTACLE_WIDTH, OBSTACLE_HEIGHT } from "../utils/constants";

interface ObstacleProps {
  position: [number, number];
}

const Obstacle: React.FC<ObstacleProps> = ({ position }) => {
  const x = position[0] - OBSTACLE_WIDTH / 2;
  const y = position[1] - OBSTACLE_HEIGHT / 2;

  return (
    <View style={[styles.container, { left: x, top: y }]}>
      <Image
        source={require("../../assets/obstacle_car_black.png")}
        style={styles.obstacle}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: OBSTACLE_WIDTH,
    height: OBSTACLE_HEIGHT,
    position: "absolute",
    overflow: "hidden",
    backgroundColor: "transparent", // Ensure no background
  },
  obstacle: {
    width: "100%",
    height: "100%",
    backgroundColor: "transparent", // Ensure no background
    transform: [{ rotate: "180deg" }], // Rotate to face downwards
  },
});

export default Obstacle;
