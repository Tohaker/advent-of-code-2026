import {
	buildInstallCommand,
	buildUninstallCommand,
} from "@stricli/auto-complete";
import { buildApplication, buildRouteMap } from "@stricli/core";
import { description, name, version } from "../package.json";
import { nestedRoutes } from "./commands/nested/commands";
import { subdirCommand } from "./commands/subdir/command";

const routes = buildRouteMap({
	routes: {
		subdir: subdirCommand,
		nested: nestedRoutes,
		install: buildInstallCommand("aoc", { bash: "__aoc_bash_complete" }),
		uninstall: buildUninstallCommand("aoc", { bash: true }),
	},
	docs: {
		brief: description,
		hideRoute: {
			install: true,
			uninstall: true,
		},
	},
});

export const app = buildApplication(routes, {
	name,
	versionInfo: {
		currentVersion: version,
	},
});
