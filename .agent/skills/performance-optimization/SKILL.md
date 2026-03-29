# Performance & Mobile Optimization (nock)

This skill provides instructions for maintaining 60 FPS performance and stability for **nock** on mobile devices.

## 60 FPS Stability
- **Logic Placement**: Only essential movement and collision logic belongs in `GameLogic.ts`. Avoid complex calculations (e.g., pathfinding, complex string manipulations).
- **Update Frequency**: The game loop runs frequently. Minimize console logs within `GameLogic.ts` as they significantly degrade performance.

## Memory Management
- **Entity Cleanup**: `delete entities[key]` for off-screen objects. If not cleaned, memory usage will grow over time, leading to lag or crashes.
- **Resource Re-use**: Use simple components for objects like road lines. Avoid using heavy images for repeated textures; use `View` components with shadows where possible.

## Efficient Re-renders
- **React.memo**: Memoize components that do not change frequently (e.g., Background, HUD containers).
- **Native Driver**: Always set `useNativeDriver: true` in `Animated` API calls.
- **Style Optimization**: Use `StyleSheet.create` for all styles. Avoid inline objects `style={{...}}` inside the game loop components.

## Testing & Profiling
- **Expo Profiler**: Use the React Native debugger or Expo's performance monitor to track FPS and JS thread occupancy.
- **Low-End Devices**: Test on older models to ensure the game remains playable at lower frame rates.
