/** biome-ignore-all lint/style/noNonNullAssertion: We assert them in a different way */
import { readFileSync } from "node:fs";
import { Combination } from "js-combinatorics";
import type { LocalContext } from "../../../context";
import type { CommandFlags } from "../../../utils/flags";
import { fetchInput } from "../../../utils/input";

interface Coordinate {
	x: number;
	y: number;
}

enum MapIcons {
	TREE = "#",
	EMPTY_SPACE = ".",
}

// TODO: extract this to helper function
const findTrees = (input: string): Coordinate[] => {
	const coordinates: Coordinate[] = [];

	const lines = input.split("\n"); // TODO: find this from std lib

	lines.forEach((line, y) => {
		const chars = line.split("");
		chars.forEach((c, x) => {
			if (c === MapIcons.TREE) coordinates.push({ x, y });
		});
	});

	return coordinates;
};

export async function part1(
	this: LocalContext,
	flags: CommandFlags,
): Promise<void> {
	const input = flags.input
		? readFileSync(flags.input, "utf-8")
		: await fetchInput("3");

	const trees = findTrees(input);

	// Plan:
	// - Find trees on the same line.
	// - For each pair, see if any trees exist at the same distance down as across for both
	// - Count quads that match

	let treesInSquares = 0;

	const linesFound = new Set<number>();

	for (const tree of trees) {
		if (linesFound.has(tree.y)) continue;

		linesFound.add(tree.y);

		const lineCombinations = new Combination(
			trees.filter(({ y }) => tree.y === y),
			2,
		);

		for (const combination of lineCombinations) {
			const distanceBetweenTrees = Math.abs(
				combination[0]!.x - combination[1]!.x,
			);

			const predictedTrees = [
				{ x: combination[0]!.x, y: combination[0]!.y + distanceBetweenTrees },
				{ x: combination[1]!.x, y: combination[1]!.y + distanceBetweenTrees },
			];

			if (
				predictedTrees.every((pt) =>
					trees.find(({ x, y }) => pt.x === x && pt.y === y),
				)
			) {
				treesInSquares++;
			}
		}
	}

	this.console.log(treesInSquares);
}

const sortCoordinates = (a: Coordinate, b: Coordinate): number => {
	if (a.x - b.x < 0) {
		return -1;
	}

	if (a.y - b.y < 0) {
		return -1;
	}

	return 0;
};

export async function part2(
	this: LocalContext,
	flags: CommandFlags,
): Promise<void> {
	const input = flags.input
		? readFileSync(flags.input, "utf-8")
		: await fetchInput("3");

	const trees = findTrees(input);

	// Plan:
	// - Find combinations of two tree
	// - For each pair, see if any trees exist at the same distance down
	//   (including any slope) as across for both
	// - Count quads that match

	const combinations = new Combination(trees, 2);

	const foundSquares: Coordinate[][] = [];

	for (const combination of combinations) {
		const x1 = combination[0]?.x;
		const x2 = combination[1]?.x;

		const y1 = combination[0]?.y;
		const y2 = combination[1]?.y;

		if (
			x1 === undefined ||
			x2 === undefined ||
			y1 === undefined ||
			y2 === undefined
		)
			throw new Error("Not all combinations were valid");

		// Point 2 must be higher in all directions than Point 1
		if (x2 <= x1 && y2 <= y1) continue;

		const predictedTrees = [
			{ x: x1 - y2, y: x2 - x1 },
			{ x: x2 - x1, y: x2 - y1 },
		];

		if (
			predictedTrees.every((pt) =>
				trees.find(({ x, y }) => pt.x === x && pt.y === y),
			)
		) {
			foundSquares.push(
				[...combination, ...predictedTrees].toSorted(sortCoordinates),
			);
		}
	}

	const tmp: string[] = [];

	const dedupedSquares = foundSquares.filter((v) => {
		if (tmp.indexOf(JSON.stringify(v)) < 0) {
			tmp.push(JSON.stringify(v));
			return v;
		}
		return false;
	});

	this.console.log(dedupedSquares.length);
}
