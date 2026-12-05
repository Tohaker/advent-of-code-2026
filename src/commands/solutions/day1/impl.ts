import { readFileSync } from "node:fs";
import type { LocalContext } from "../../../context";
import { fetchInput } from "../../../utils/input";

type Day1CommandFlags = {
	input?: string;
};

const parseInput = async (input?: string) =>
	(input ? readFileSync(input).toString() : await fetchInput("1"))
		.trim()
		.split("\n")
		.map((l) => parseInt(l, 10));

const getIdFrequencies = (ids: number[]) =>
	ids.reduce<Map<number, number>>((acc, curr) => {
		const value = acc.getOrInsert(curr, 1);

		if (value) {
			acc.set(curr, value + 1);
		}

		return acc;
	}, new Map());

const sortFrequencies = (freqs: Map<number, number>, dir: "asc" | "desc") => {
	const freqArr = Array.from(freqs.entries());

	if (dir === "asc") {
		return freqArr
			.toSorted(([_, aFreq], [__, bFreq]) => aFreq - bFreq)
			.map(([k]) => k);
	} else {
		return freqArr
			.toSorted(([_, aFreq], [__, bFreq]) => bFreq - aFreq)
			.map(([k]) => k);
	}
};

export async function part1(
	this: LocalContext,
	flags: Day1CommandFlags,
): Promise<void> {
	const ids = await parseInput(flags.input);
	const idFrequencies = getIdFrequencies(ids);
	const sortedFrequencies = sortFrequencies(idFrequencies, "desc");

	this.console.log(sortedFrequencies.slice(0, 3).reduce((a, c) => a * c, 1));
}

export async function part2(
	this: LocalContext,
	flags: Day1CommandFlags,
): Promise<void> {
	const ids = await parseInput(flags.input);
	const idFrequencies = getIdFrequencies(ids);
	const sortedFrequencies = sortFrequencies(idFrequencies, "asc");

	this.console.log(sortedFrequencies.slice(0, 3).reduce((a, c) => a * c, 1));
}
