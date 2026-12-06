import { buildCommand, buildRouteMap } from "@stricli/core";

export const part1Command = buildCommand({
	loader: async () => {
		const { part1 } = await import("./impl");
		return part1;
	},
	parameters: {
		flags: {
			input: {
				kind: "parsed",
				parse: String,
				brief: "Input file to use",
				optional: true,
			},
		},
	},
	docs: {
		brief: "Solution for Part 1",
	},
});

// export const part2Command = buildCommand({
// 	loader: async () => {
// 		const { part2 } = await import("./impl");
// 		return part2;
// 	},
// 	parameters: {
// 		flags: {
// 			input: {
// 				kind: "parsed",
// 				parse: String,
// 				brief: "Input file to use",
// 				optional: true,
// 			},
// 		},
// 	},
// 	docs: {
// 		brief: "Solution for Part 2",
// 	},
// });

export const day4Routes = buildRouteMap({
	routes: {
		part1: part1Command,
		// part2: part2Command,
	},
	docs: {
		brief: "Solutions for Day 4",
	},
});
