// Shades of the selection blue (--accent-tint, #394be3 = oklch(0.50 0.23 270)):
// 5 intensity levels from dark to bright, with the accent itself in the middle.
// Level 0 = no contributions, Level 4 = highest activity
const TILE_LEVELS = [
	"oklch(0.36 0.1 270.23)",
	"oklch(0.44 0.17 270.23)",
	"oklch(0.5036 0.2277 270.23)",
	"oklch(0.63 0.18 270.23)",
	"oklch(0.76 0.12 270.23)",
] as const;

export const EMPTY_TILE_COLOR = "oklch(0.28 0.005 270.23)";

export function getTileColor(level: number): string {
	return TILE_LEVELS[Math.max(0, Math.min(4, level))];
}

export function getIntensityLevel(count: number, maxCount: number): number {
	if (count === 0 || maxCount <= 0) return 0;
	const ratio = Math.sqrt(count / maxCount);
	if (ratio <= 0.25) return 1;
	if (ratio <= 0.5) return 2;
	if (ratio <= 0.75) return 3;
	return 4;
}
