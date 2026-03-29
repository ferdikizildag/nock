import { StatusBar } from "expo-status-bar";
import React, { useState, useRef } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { GameEngine } from "react-native-game-engine";
import Car from "./src/components/Car";
import Road from "./src/components/Road";
import GameLogic from "./src/systems/GameLogic";
import { SCREEN_WIDTH, SCREEN_HEIGHT } from "./src/utils/constants";

export default function App() {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [gameHasStarted, setGameHasStarted] = useState(false);
  const gameEngine = useRef<any>(null);

  const onEvent = (e: any) => {
    if (e.type === "game-over") {
      setRunning(false);
    } else if (e.type === "score") {
      setScore((prev) => prev + 1);
    }
  };

  const startGame = () => {
    setScore(0);
    setRunning(true);
    setGameHasStarted(true);
    
    // Reset entities using swap
    if (gameEngine.current && typeof gameEngine.current.swap === "function") {
        gameEngine.current.swap({
            player: {
                position: [SCREEN_WIDTH / 2, SCREEN_HEIGHT - 120],
                renderer: Car,
            },
        });
    }
  };

  return (
    <View style={styles.container}>
      <Road />
      <GameEngine
        ref={gameEngine}
        style={styles.gameContainer}
        systems={[GameLogic]}
        onEvent={onEvent}
        entities={{
          player: {
            position: [SCREEN_WIDTH / 2, SCREEN_HEIGHT - 120],
            renderer: Car,
          },
          score: score, // Pass score to the logic system for leveling
        }}
        running={running}
      >
        <StatusBar style="auto" hidden />
      </GameEngine>

      {!running && (
        <View style={styles.fullScreen}>
          {gameHasStarted && (
            <>
              <Text style={styles.gameOverText}>CRASHED!</Text>
              <Text style={styles.scoreText}>SCORE: {score}</Text>
              <Text style={styles.levelText}>LEVEL: {Math.floor(score / 10) + 1}</Text>
            </>
          )}
          <TouchableOpacity style={styles.button} onPress={startGame}>
            <Text style={styles.buttonText}>{gameHasStarted ? "RETRY" : "START RACE"}</Text>
          </TouchableOpacity>
        </View>
      )}

      {running && (
        <View style={styles.scoreBoard}>
          <Text style={styles.scoreBoardText}>SCORE: {score}</Text>
          <Text style={styles.levelBoardText}>LEVEL: {Math.floor(score / 10) + 1}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gameContainer: {
    flex: 1,
  },
  fullScreen: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#ff0000",
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#fff",
  },
  buttonText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  scoreText: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 30,
  },
  gameOverText: {
    color: "#ff0000",
    fontSize: 54,
    fontWeight: "bold",
    marginBottom: 10,
    textShadowColor: "#000",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  scoreBoard: {
    position: "absolute",
    top: 60,
    left: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  scoreBoardText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  levelBoardText: {
    color: "#fbbf24",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },
  levelText: {
    color: "#fbbf24",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
