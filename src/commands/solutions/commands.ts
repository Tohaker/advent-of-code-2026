import { buildRouteMap } from "@stricli/core";
import { day1Routes } from "./day1/commands";

export const solutionsRoutes = buildRouteMap({
	routes: {
		day1: day1Routes,
	},
	docs: {
		brief: "Solutions for the whole Advent of Code",
	},
});
