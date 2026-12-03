import { buildRouteMap } from "@stricli/core";
import { day1Routes } from "./day1/commands";
import { day2Routes } from "./day2/commands";
import { day3Routes } from "./day3/commands";

export const solutionsRoutes = buildRouteMap({
	routes: {
		day1: day1Routes,
		day2: day2Routes,
		day3: day3Routes,
	},
	docs: {
		brief: "Solutions for the whole Advent of Code",
	},
});
