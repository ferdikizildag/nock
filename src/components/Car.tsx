import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { CAR_WIDTH, CAR_HEIGHT } from "../utils/constants";

interface CarProps {
  position: [number, number];
}

const Car: React.FC<CarProps> = ({ position }) => {
  const x = position[0] - CAR_WIDTH / 2;
  const y = position[1] - CAR_HEIGHT / 2;

  return (
    <View style={[styles.container, { left: x, top: y }]}>
      <Image
        source={require("../../assets/player_car_black.png")}
        style={styles.car}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CAR_WIDTH,
    height: CAR_HEIGHT,
    position: "absolute",
    overflow: "hidden",
    backgroundColor: "transparent", // Ensure no background
  },
  car: {
    width: "100%",
    height: "100%",
    backgroundColor: "transparent", // Ensure no background
  },
});

export default Car;
