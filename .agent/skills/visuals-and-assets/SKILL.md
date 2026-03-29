# Visuals & Asset Management (nock)

This skill provides instructions for creating a **premium arcade** look and feel for **nock**, using high-quality aesthetics and responsive design.

## Neon Aesthetic
- **Colors**: Use a vibrant HSL-based palette for consistent contrast.
  - Car Glow: `shadowColor: '#00ccff'`, `shadowBlur: 10`.
  - Obstacle Glow: `shadowColor: '#ff0055'`, `shadowBlur: 10`.
- **Gradients**: Use `LinearGradient` (from `expo-linear-gradient`) and background styles to create depth.

## Asset Handling
- **Icons**: Use `Ionicons` for UI elements (Score, Level, High Score).
- **Sprites**: Araba ve engeller için `tintColor` kullanarak tek bir aseti birden fazla varyasyonla kullanın.
- **Dynamic Sizing**: Calculate dimensions based on `SCREEN_WIDTH` for a responsive experience across devices.

## Performance-Friendly UI
- **Animated API**: Use it for "Game Over" and "Level Up" screens.
- **Micro-Animations**: Add a slight scale-up effect when a player collects a power-up.

## Branding
- **Typography**: Use a consistent font (e.g., 'Orbitron' or 'Inter').
- **Logo**: Define a title style in `App.tsx` that uses neon shadows.
