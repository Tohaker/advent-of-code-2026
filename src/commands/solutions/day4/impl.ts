import { readFileSync } from "node:fs";
import { Permutation, PowerSet } from "js-combinatorics";
import type { CommonCommandFlags, LocalContext } from "../../../context";

export const checkInstructionMatches = (
	instructions: string[],
	barcode: string[],
): boolean => {
	const extendedInstructions: string[] = [];

	while (extendedInstructions.length < barcode.length) {
		extendedInstructions.push(...instructions);
	}

	return barcode.every((v, i) => ["?", extendedInstructions[i]].includes(v));
};

export const findMinimumInstructions = (barcode: string[]): number => {
	// If all ? then the minimum is always 1
	if (barcode.every((b) => b === "?")) return 1;

	const instructionPowerSet = new PowerSet("roygbv");

	let minimum = 10; // Low number but we shouldn't get more than this

	for (const powerSet of instructionPowerSet) {
		// 0-length instructions are invalid
		if (!powerSet.length) continue;

		const permutations = new Permutation(powerSet);

		for (const instructions of permutations) {
			if (
				instructions.length < minimum &&
				checkInstructionMatches(instructions, barcode)
			) {
				minimum = instructions.length;

				if (minimum === 1) {
					break;
				}
			}
		}
	}

	return minimum;
};

export async function part1(
	this: LocalContext,
	flags: CommonCommandFlags,
): Promise<void> {
	const barcodes = readFileSync(flags.input, "utf-8")
		.split("\n")
		.map((b) => b.split(""));

	this.console.log(
		barcodes.reduce(
			(acc, barcode) => acc + findMinimumInstructions(barcode),
			0,
		),
	);
}
