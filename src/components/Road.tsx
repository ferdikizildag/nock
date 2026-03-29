import React from "react";
import { View, StyleSheet } from "react-native";
import { SCREEN_WIDTH, SCREEN_HEIGHT } from "../utils/constants";

const Road = () => {
  return (
    <View style={styles.container}>
      {/* Grass Left */}
      <View style={styles.grass} />
      
      {/* Road */}
      <View style={styles.road}>
        {/* Lane lines */}
        <View style={[styles.laneSeparator, { left: "33%" }]} />
        <View style={[styles.laneSeparator, { left: "66%" }]} />
        
        {/* Borders */}
        <View style={styles.borderLeft} />
        <View style={styles.borderRight} />
      </View>
      
      {/* Grass Right */}
      <View style={styles.grass} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    position: "absolute",
    top: 0,
    left: 0,
  },
  grass: {
    flex: 1,
    backgroundColor: "#1b5e20",
  },
  road: {
    flex: 6,
    backgroundColor: "#000",
    position: "relative",
  },
  laneSeparator: {
    position: "absolute",
    width: 6,
    height: "100%",
    backgroundColor: "white",
    opacity: 0.8,
  },
  borderLeft: {
    position: "absolute",
    left: 0,
    width: 10,
    height: "100%",
    backgroundColor: "#888",
  },
  borderRight: {
    position: "absolute",
    right: 0,
    width: 10,
    height: "100%",
    backgroundColor: "#888",
  },
});

export default Road;
