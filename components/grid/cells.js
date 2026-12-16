/*
 * Places an absolutely positioned box on the 64px blueprint grid,
 * counted in cells from the centre line and the top of its container,
 * so it sits exactly inside the grid lines.
 */
export const CELL = 64;

export const cellStyle = (col, row, w = 1, h = 1) => ({
	left: `calc(50% + ${col * CELL + 1}px)`,
	top: `${row * CELL + 1}px`,
	width: `${w * CELL - 1}px`,
	height: `${h * CELL - 1}px`,
});
