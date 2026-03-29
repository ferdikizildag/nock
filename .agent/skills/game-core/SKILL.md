# Game Core & Systems (nock)

This skill provides instructions for managing the `react-native-game-engine` and the core mechanics of the **nock** arcade racing game.

## Overview
The game uses a single-loop system in `src/systems/GameLogic.ts`. All entities are managed in the `entities` object and updated based on the `time.current` clock.

## Entity Management
- **Naming Convention**: Obstacles should be named `obstacle_[id]`. Player is always `player`. Power-ups should be `powerup_[id]`.
- **Cleanup**: Always delete entities that move off-screen (`position[1] > SCREEN_HEIGHT + BUFFER`).

## Collision Logic
- **Precision**: Use a combination of `distX` and `distY` for collision.
- **Hitbox Tuning**: For better "feel", hitboxes should be slightly smaller than the visual asset (e.g., `distX < 30 && distY < 60` for a car).
- **Special States**: Check for `player.shielded` or `player.invincible` before triggering `game-over`.

## Adding Special Mechanics (Power-ups)
To add a new mechanic (e.g., a Shield or Speed Boost):
1. **Spawn**: Create a new entity in `GameLogic.ts` with a `type` property.
2. **Collect**: In the main loop, detect collision between `player` and the power-up.
3. **Trigger**: 
   - Apply effect (e.g., `entities.player.shield = true`).
   - `dispatch` an event to `App.tsx` for UI feedback (e.g., an icon showing shield status).
4. **Timer**: Use `time.current` to track the expiration of the effect.

```typescript
// Example Power-up Collision
if (distX < 30 && distY < 60) {
  if (entities[key].type === 'shield') {
    entities.player.shield = true;
    entities.player.shieldTimer = time.current + 5000; // 5 seconds
    delete entities[key];
  }
}
```

## Level Scaling
- **Speed**: Increase `currentSpeed` linearly or exponentially (e.g., `currentSpeed = BASE_SPEED + (level - 1) * 1.5`).
- **Spawn Interval**: Decrease the interval, but set a `MIN_SPAWN_INTERVAL` (e.g., 500ms) to ensure playability.
